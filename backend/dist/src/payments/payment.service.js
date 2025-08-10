"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentService = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const stripe_1 = require("stripe");
const database_service_1 = require("../database/database.service");
let PaymentService = class PaymentService {
    configService;
    databaseService;
    stripe;
    constructor(configService, databaseService) {
        this.configService = configService;
        this.databaseService = databaseService;
        const secretKey = this.configService.get('STRIPE_SECRET_KEY');
        if (!secretKey) {
            throw new Error('STRIPE_SECRET_KEY is not configured');
        }
        this.stripe = new stripe_1.default(secretKey, {
            apiVersion: '2024-06-20',
        });
    }
    async createPaymentIntent(orderId, userId) {
        const order = await this.databaseService.order.findUnique({
            where: { id: orderId },
            include: {
                user: true,
                items: {
                    include: {
                        product: true,
                    },
                },
            },
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        if (order.userId !== userId) {
            throw new common_1.BadRequestException('Unauthorized access to order');
        }
        if (order.paymentStatus === 'PAID') {
            throw new common_1.BadRequestException('Order is already paid');
        }
        try {
            const paymentIntent = await this.stripe.paymentIntents.create({
                amount: Math.round(order.totalAmount * 100),
                currency: 'usd',
                metadata: {
                    orderId: order.id,
                    userId: order.userId,
                },
                description: `Payment for Order #${order.orderNumber}`,
            });
            await this.databaseService.order.update({
                where: { id: orderId },
                data: {
                    paymentIntentId: paymentIntent.id,
                    paymentMethod: 'STRIPE',
                },
            });
            await this.databaseService.payment.create({
                data: {
                    orderId: order.id,
                    paymentMethod: 'STRIPE',
                    paymentIntentId: paymentIntent.id,
                    amount: order.totalAmount,
                    currency: 'USD',
                    status: 'PENDING',
                },
            });
            return {
                clientSecret: paymentIntent.client_secret,
                paymentIntentId: paymentIntent.id,
            };
        }
        catch (error) {
            throw new common_1.BadRequestException(`Failed to create payment intent: ${error.message}`);
        }
    }
    async confirmPayment(paymentIntentId) {
        try {
            const paymentIntent = await this.stripe.paymentIntents.retrieve(paymentIntentId);
            if (paymentIntent.status === 'succeeded') {
                const orderId = paymentIntent.metadata.orderId;
                await this.databaseService.order.update({
                    where: { id: orderId },
                    data: {
                        paymentStatus: 'PAID',
                        status: 'CONFIRMED',
                    },
                });
                await this.databaseService.payment.updateMany({
                    where: { paymentIntentId },
                    data: { status: 'PAID' },
                });
                return { success: true, orderId };
            }
            return { success: false, status: paymentIntent.status };
        }
        catch (error) {
            throw new common_1.BadRequestException(`Failed to confirm payment: ${error.message}`);
        }
    }
    async processRefund(orderId, amount) {
        const order = await this.databaseService.order.findUnique({
            where: { id: orderId },
        });
        if (!order || !order.paymentIntentId) {
            throw new common_1.NotFoundException('Order or payment not found');
        }
        try {
            const refund = await this.stripe.refunds.create({
                payment_intent: order.paymentIntentId,
                amount: amount ? Math.round(amount * 100) : undefined,
            });
            const refundAmount = refund.amount / 100;
            const isFullRefund = refundAmount >= order.totalAmount;
            await this.databaseService.order.update({
                where: { id: orderId },
                data: {
                    paymentStatus: isFullRefund ? 'REFUNDED' : 'PARTIALLY_REFUNDED',
                    status: isFullRefund ? 'REFUNDED' : order.status,
                },
            });
            await this.databaseService.payment.create({
                data: {
                    orderId: order.id,
                    paymentMethod: 'STRIPE',
                    paymentIntentId: refund.id,
                    amount: -refundAmount,
                    currency: 'USD',
                    status: 'PAID',
                },
            });
            return {
                refundId: refund.id,
                amount: refundAmount,
                status: refund.status,
            };
        }
        catch (error) {
            throw new common_1.BadRequestException(`Failed to process refund: ${error.message}`);
        }
    }
    async handleWebhook(signature, payload) {
        const webhookSecret = this.configService.get('STRIPE_WEBHOOK_SECRET');
        if (!webhookSecret) {
            throw new Error('STRIPE_WEBHOOK_SECRET is not configured');
        }
        try {
            const event = this.stripe.webhooks.constructEvent(payload, signature, webhookSecret);
            const existingEvent = await this.databaseService.webhookEvent.findUnique({
                where: { eventId: event.id },
            });
            if (existingEvent) {
                return { processed: true, message: 'Event already processed' };
            }
            await this.databaseService.webhookEvent.create({
                data: {
                    eventId: event.id,
                    eventType: event.type,
                    source: 'STRIPE',
                    data: event.data,
                },
            });
            await this.processWebhookEvent(event);
            await this.databaseService.webhookEvent.update({
                where: { eventId: event.id },
                data: { processed: true },
            });
            return { processed: true, eventType: event.type };
        }
        catch (error) {
            console.error('Webhook processing error:', error);
            try {
                await this.databaseService.webhookEvent.create({
                    data: {
                        eventId: `failed_${Date.now()}`,
                        eventType: 'webhook_error',
                        source: 'STRIPE',
                        data: { error: error.message, signature, payload: payload.toString() },
                        processingError: error.message,
                    },
                });
            }
            catch (dbError) {
                console.error('Failed to store webhook error:', dbError);
            }
            return { processed: false, error: error.message };
        }
    }
    async processWebhookEvent(event) {
        switch (event.type) {
            case 'payment_intent.succeeded':
                await this.handlePaymentSucceeded(event.data.object);
                break;
            case 'payment_intent.payment_failed':
                await this.handlePaymentFailed(event.data.object);
                break;
            case 'charge.dispute.created':
                await this.handleChargeDispute(event.data.object);
                break;
            default:
                console.log(`Unhandled event type: ${event.type}`);
        }
    }
    async handlePaymentSucceeded(paymentIntent) {
        const orderId = paymentIntent.metadata.orderId;
        if (orderId) {
            await this.databaseService.order.update({
                where: { id: orderId },
                data: {
                    paymentStatus: 'PAID',
                    status: 'CONFIRMED',
                },
            });
            await this.databaseService.payment.updateMany({
                where: { paymentIntentId: paymentIntent.id },
                data: { status: 'PAID' },
            });
        }
    }
    async handlePaymentFailed(paymentIntent) {
        const orderId = paymentIntent.metadata.orderId;
        if (orderId) {
            await this.databaseService.order.update({
                where: { id: orderId },
                data: {
                    paymentStatus: 'FAILED',
                },
            });
            await this.databaseService.payment.updateMany({
                where: { paymentIntentId: paymentIntent.id },
                data: {
                    status: 'FAILED',
                    failureReason: paymentIntent.last_payment_error?.message || 'Payment failed',
                },
            });
        }
    }
    async handleChargeDispute(dispute) {
        console.log('Charge dispute created:', dispute.id);
    }
};
exports.PaymentService = PaymentService;
exports.PaymentService = PaymentService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService,
        database_service_1.DatabaseService])
], PaymentService);
//# sourceMappingURL=payment.service.js.map