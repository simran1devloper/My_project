import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';
import { DatabaseService } from '../database/database.service';

@Injectable()
export class PaymentService {
  private stripe: Stripe;

  constructor(
    private configService: ConfigService,
    private databaseService: DatabaseService,
  ) {
    const secretKey = this.configService.get<string>('STRIPE_SECRET_KEY');
    if (!secretKey) {
      throw new Error('STRIPE_SECRET_KEY is not configured');
    }
    
    this.stripe = new Stripe(secretKey, {
      apiVersion: '2024-06-20',
    });
  }

  async createPaymentIntent(orderId: string, userId: string) {
    // Get order details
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
      throw new NotFoundException('Order not found');
    }

    if (order.userId !== userId) {
      throw new BadRequestException('Unauthorized access to order');
    }

    if (order.paymentStatus === 'PAID') {
      throw new BadRequestException('Order is already paid');
    }

    try {
      // Create payment intent
      const paymentIntent = await this.stripe.paymentIntents.create({
        amount: Math.round(order.totalAmount * 100), // Convert to cents
        currency: 'usd',
        metadata: {
          orderId: order.id,
          userId: order.userId,
        },
        description: `Payment for Order #${order.orderNumber}`,
      });

      // Update order with payment intent ID
      await this.databaseService.order.update({
        where: { id: orderId },
        data: {
          paymentIntentId: paymentIntent.id,
          paymentMethod: 'STRIPE',
        },
      });

      // Create payment record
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
    } catch (error) {
      throw new BadRequestException(`Failed to create payment intent: ${error.message}`);
    }
  }

  async confirmPayment(paymentIntentId: string) {
    try {
      const paymentIntent = await this.stripe.paymentIntents.retrieve(paymentIntentId);
      
      if (paymentIntent.status === 'succeeded') {
        const orderId = paymentIntent.metadata.orderId;
        
        // Update order status
        await this.databaseService.order.update({
          where: { id: orderId },
          data: {
            paymentStatus: 'PAID',
            status: 'CONFIRMED',
          },
        });

        // Update payment record
        await this.databaseService.payment.updateMany({
          where: { paymentIntentId },
          data: { status: 'PAID' },
        });

        return { success: true, orderId };
      }

      return { success: false, status: paymentIntent.status };
    } catch (error) {
      throw new BadRequestException(`Failed to confirm payment: ${error.message}`);
    }
  }

  async processRefund(orderId: string, amount?: number) {
    const order = await this.databaseService.order.findUnique({
      where: { id: orderId },
    });

    if (!order || !order.paymentIntentId) {
      throw new NotFoundException('Order or payment not found');
    }

    try {
      const refund = await this.stripe.refunds.create({
        payment_intent: order.paymentIntentId,
        amount: amount ? Math.round(amount * 100) : undefined, // Convert to cents or full refund
      });

      // Update order status
      const refundAmount = refund.amount / 100; // Convert back to dollars
      const isFullRefund = refundAmount >= order.totalAmount;

      await this.databaseService.order.update({
        where: { id: orderId },
        data: {
          paymentStatus: isFullRefund ? 'REFUNDED' : 'PARTIALLY_REFUNDED',
          status: isFullRefund ? 'REFUNDED' : order.status,
        },
      });

      // Create refund payment record
      await this.databaseService.payment.create({
        data: {
          orderId: order.id,
          paymentMethod: 'STRIPE',
          paymentIntentId: refund.id,
          amount: -refundAmount, // Negative amount for refund
          currency: 'USD',
          status: 'PAID',
        },
      });

      return {
        refundId: refund.id,
        amount: refundAmount,
        status: refund.status,
      };
    } catch (error) {
      throw new BadRequestException(`Failed to process refund: ${error.message}`);
    }
  }

  async handleWebhook(signature: string, payload: Buffer) {
    const webhookSecret = this.configService.get<string>('STRIPE_WEBHOOK_SECRET');
    
    if (!webhookSecret) {
      throw new Error('STRIPE_WEBHOOK_SECRET is not configured');
    }

    try {
      const event = this.stripe.webhooks.constructEvent(payload, signature, webhookSecret);

      // Check if event was already processed
      const existingEvent = await this.databaseService.webhookEvent.findUnique({
        where: { eventId: event.id },
      });

      if (existingEvent) {
        return { processed: true, message: 'Event already processed' };
      }

      // Store webhook event
      await this.databaseService.webhookEvent.create({
        data: {
          eventId: event.id,
          eventType: event.type,
          source: 'STRIPE',
          data: event.data as any,
        },
      });

      // Process the event
      await this.processWebhookEvent(event);

      // Mark as processed
      await this.databaseService.webhookEvent.update({
        where: { eventId: event.id },
        data: { processed: true },
      });

      return { processed: true, eventType: event.type };
    } catch (error) {
      // Log error but don't throw to avoid webhook retry loops
      console.error('Webhook processing error:', error);
      
      // Store failed event for debugging
      try {
        await this.databaseService.webhookEvent.create({
          data: {
            eventId: `failed_${Date.now()}`,
            eventType: 'webhook_error',
            source: 'STRIPE',
            data: { error: error.message, signature, payload: payload.toString() } as any,
            processingError: error.message,
          },
        });
      } catch (dbError) {
        console.error('Failed to store webhook error:', dbError);
      }

      return { processed: false, error: error.message };
    }
  }

  private async processWebhookEvent(event: Stripe.Event) {
    switch (event.type) {
      case 'payment_intent.succeeded':
        await this.handlePaymentSucceeded(event.data.object as Stripe.PaymentIntent);
        break;
      
      case 'payment_intent.payment_failed':
        await this.handlePaymentFailed(event.data.object as Stripe.PaymentIntent);
        break;
      
      case 'charge.dispute.created':
        await this.handleChargeDispute(event.data.object as Stripe.Dispute);
        break;
      
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }
  }

  private async handlePaymentSucceeded(paymentIntent: Stripe.PaymentIntent) {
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

  private async handlePaymentFailed(paymentIntent: Stripe.PaymentIntent) {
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

  private async handleChargeDispute(dispute: Stripe.Dispute) {
    // Handle charge disputes - notify admin, update order status, etc.
    console.log('Charge dispute created:', dispute.id);
    
    // You can implement additional logic here like:
    // - Sending notifications to admins
    // - Updating order status
    // - Creating dispute records
  }
}

