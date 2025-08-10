import { Resolver, Mutation, Query, Args, Context, Int } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { OrderService } from './order.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/auth.decorators';
import { CreateOrderInput, Order } from './dto/order.dto';

@Resolver(() => Order)
export class OrderResolver {
  constructor(private orderService: OrderService) {}

  @Mutation(() => Order)
  @UseGuards(JwtAuthGuard)
  async createOrder(
    @Args('input') createOrderInput: CreateOrderInput,
    @Context() context: any,
  ): Promise<Order> {
    const userId = context.req.user.id;
    return this.orderService.createOrder(createOrderInput, userId);
  }

  @Query(() => Order)
  @UseGuards(JwtAuthGuard)
  async getOrder(
    @Args('id') id: string,
    @Context() context: any,
  ): Promise<Order> {
    const userId = context.req.user.id;
    const userRoles = context.req.user.roles || [];
    
    // Admins can view any order, users can only view their own
    const isAdmin = userRoles.includes('ADMIN');
    return this.orderService.getOrder(id, isAdmin ? undefined : userId);
  }

  @Query(() => [Order])
  @UseGuards(JwtAuthGuard)
  async getUserOrders(
    @Args('limit', { type: () => Int, defaultValue: 10 }) limit: number,
    @Args('offset', { type: () => Int, defaultValue: 0 }) offset: number,
    @Context() context: any,
  ): Promise<Order[]> {
    const userId = context.req.user.id;
    return this.orderService.getUserOrders(userId, limit, offset);
  }

  @Mutation(() => Order)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'SELLER')
  async updateOrderStatus(
    @Args('orderId') orderId: string,
    @Args('status') status: string,
  ): Promise<Order> {
    return this.orderService.updateOrderStatus(orderId, status);
  }
}

