import { Field, InputType, ObjectType, Float } from '@nestjs/graphql';
import { IsString, IsOptional, IsNumber, Min } from 'class-validator';

@InputType()
export class CreatePaymentIntentInput {
  @Field()
  @IsString()
  orderId: string;
}

@InputType()
export class ConfirmPaymentInput {
  @Field()
  @IsString()
  paymentIntentId: string;
}

@InputType()
export class ProcessRefundInput {
  @Field()
  @IsString()
  orderId: string;

  @Field(() => Float, { nullable: true })
  @IsOptional()
  @IsNumber()
  @Min(0.01)
  amount?: number;
}

@ObjectType()
export class PaymentIntentResponse {
  @Field()
  clientSecret: string;

  @Field()
  paymentIntentId: string;
}

@ObjectType()
export class PaymentConfirmationResponse {
  @Field()
  success: boolean;

  @Field({ nullable: true })
  orderId?: string;

  @Field({ nullable: true })
  status?: string;
}

@ObjectType()
export class RefundResponse {
  @Field()
  refundId: string;

  @Field(() => Float)
  amount: number;

  @Field()
  status: string;
}

