import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { CreateOrderInput } from './dto/order.dto';

@Injectable()
export class OrderService {
  constructor(private databaseService: DatabaseService) {}

  async createOrder(createOrderInput: CreateOrderInput, userId: string) {
    const { items, shippingAddressId, billingAddressId } = createOrderInput;

    // Validate products and calculate totals
    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await this.databaseService.product.findUnique({
        where: { id: item.productId },
      });

      if (!product) {
        throw new NotFoundException(`Product with ID ${item.productId} not found`);
      }

      if (!product.isActive) {
        throw new BadRequestException(`Product ${product.name} is not available`);
      }

      if (product.trackQuantity && product.quantity < item.quantity) {
        throw new BadRequestException(`Insufficient stock for product ${product.name}`);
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

    // Calculate tax and shipping (simplified for demo)
    const taxRate = 0.08; // 8% tax
    const taxAmount = subtotal * taxRate;
    const shippingAmount = subtotal > 100 ? 0 : 10; // Free shipping over $100
    const totalAmount = subtotal + taxAmount + shippingAmount;

    // Generate order number
    const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;

    // Create order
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

    // Update product quantities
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

  async getOrder(orderId: string, userId?: string) {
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
      throw new NotFoundException('Order not found');
    }

    // If userId is provided, check ownership
    if (userId && order.userId !== userId) {
      throw new BadRequestException('Unauthorized access to order');
    }

    return order;
  }

  async getUserOrders(userId: string, limit = 10, offset = 0) {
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

  async updateOrderStatus(orderId: string, status: string) {
    const order = await this.databaseService.order.findUnique({
      where: { id: orderId },
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return this.databaseService.order.update({
      where: { id: orderId },
      data: { status },
    });
  }
}

