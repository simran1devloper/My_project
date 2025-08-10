import { Resolver, Mutation, Args, Context } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { PaymentService } from './payment.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/auth.decorators';
import {
  CreatePaymentIntentInput,
  ConfirmPaymentInput,
  ProcessRefundInput,
  PaymentIntentResponse,
  PaymentConfirmationResponse,
  RefundResponse,
} from './dto/payment.dto';

@Resolver()
export class PaymentResolver {
  constructor(private paymentService: PaymentService) {}

  @Mutation(() => PaymentIntentResponse)
  @UseGuards(JwtAuthGuard)
  async createPaymentIntent(
    @Args('input') input: CreatePaymentIntentInput,
    @Context() context: any,
  ): Promise<PaymentIntentResponse> {
    const userId = context.req.user.id;
    return this.paymentService.createPaymentIntent(input.orderId, userId);
  }

  @Mutation(() => PaymentConfirmationResponse)
  @UseGuards(JwtAuthGuard)
  async confirmPayment(
    @Args('input') input: ConfirmPaymentInput,
  ): Promise<PaymentConfirmationResponse> {
    return this.paymentService.confirmPayment(input.paymentIntentId);
  }

  @Mutation(() => RefundResponse)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN', 'SELLER')
  async processRefund(
    @Args('input') input: ProcessRefundInput,
  ): Promise<RefundResponse> {
    return this.paymentService.processRefund(input.orderId, input.amount);
  }
}

