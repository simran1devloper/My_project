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
exports.OrderService = void 0;
const common_1 = require("@nestjs/common");
const database_service_1 = require("../database/database.service");
let OrderService = class OrderService {
    databaseService;
    constructor(databaseService) {
        this.databaseService = databaseService;
    }
    async createOrder(createOrderInput, userId) {
        const { items, shippingAddressId, billingAddressId } = createOrderInput;
        let subtotal = 0;
        const orderItems = [];
        for (const item of items) {
            const product = await this.databaseService.product.findUnique({
                where: { id: item.productId },
            });
            if (!product) {
                throw new common_1.NotFoundException(`Product with ID ${item.productId} not found`);
            }
            if (!product.isActive) {
                throw new common_1.BadRequestException(`Product ${product.name} is not available`);
            }
            if (product.trackQuantity && product.quantity < item.quantity) {
                throw new common_1.BadRequestException(`Insufficient stock for product ${product.name}`);
            }
            const itemPrice = product.price;
            const itemTotal = itemPrice * item.quantity;
            subtotal += itemTotal;
            orderItems.push({
                productId: item.productId,
                variantId: item.variantId,
                quantity: item.quantity,
                price: itemPrice,
                totalPrice: itemTotal,
            });
        }
        const taxRate = 0.08;
        const taxAmount = subtotal * taxRate;
        const shippingAmount = subtotal > 100 ? 0 : 10;
        const totalAmount = subtotal + taxAmount + shippingAmount;
        const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
        const order = await this.databaseService.order.create({
            data: {
                orderNumber,
                userId,
                status: 'PENDING',
                paymentStatus: 'PENDING',
                fulfillmentStatus: 'UNFULFILLED',
                subtotal,
                taxAmount,
                shippingAmount,
                discountAmount: 0,
                totalAmount,
                shippingAddressId,
                billingAddressId,
                items: {
                    create: orderItems,
                },
            },
            include: {
                items: true,
            },
        });
        for (const item of items) {
            const product = await this.databaseService.product.findUnique({
                where: { id: item.productId },
            });
            if (product && product.trackQuantity) {
                await this.databaseService.product.update({
                    where: { id: item.productId },
                    data: {
                        quantity: product.quantity - item.quantity,
                    },
                });
            }
        }
        return order;
    }
    async getOrder(orderId, userId) {
        const order = await this.databaseService.order.findUnique({
            where: { id: orderId },
            include: {
                items: {
                    include: {
                        product: true,
                    },
                },
                user: true,
            },
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        if (userId && order.userId !== userId) {
            throw new common_1.BadRequestException('Unauthorized access to order');
        }
        return order;
    }
    async getUserOrders(userId, limit = 10, offset = 0) {
        const orders = await this.databaseService.order.findMany({
            where: { userId },
            include: {
                items: {
                    include: {
                        product: true,
                    },
                },
            },
            orderBy: { createdAt: 'desc' },
            take: limit,
            skip: offset,
        });
        return orders;
    }
    async updateOrderStatus(orderId, status) {
        const order = await this.databaseService.order.findUnique({
            where: { id: orderId },
        });
        if (!order) {
            throw new common_1.NotFoundException('Order not found');
        }
        return this.databaseService.order.update({
            where: { id: orderId },
            data: { status },
        });
    }
};
exports.OrderService = OrderService;
exports.OrderService = OrderService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [database_service_1.DatabaseService])
], OrderService);
//# sourceMappingURL=order.service.js.map