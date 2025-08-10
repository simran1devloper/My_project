import { Field, InputType, ObjectType, Float, Int } from '@nestjs/graphql';
import { IsString, IsArray, IsNumber, Min, IsOptional } from 'class-validator';

@InputType()
export class OrderItemInput {
  @Field()
  @IsString()
  productId: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  variantId?: string;

  @Field(() => Int)
  @IsNumber()
  @Min(1)
  quantity: number;
}

@InputType()
export class CreateOrderInput {
  @Field(() => [OrderItemInput])
  @IsArray()
  items: OrderItemInput[];

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  shippingAddressId?: string;

  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  billingAddressId?: string;
}

@ObjectType()
export class OrderItem {
  @Field()
  id: string;

  @Field()
  productId: string;

  @Field({ nullable: true })
  variantId?: string;

  @Field(() => Int)
  quantity: number;

  @Field(() => Float)
  price: number;

  @Field(() => Float)
  totalPrice: number;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;
}

@ObjectType()
export class Order {
  @Field()
  id: string;

  @Field()
  orderNumber: string;

  @Field()
  userId: string;

  @Field()
  status: string;

  @Field()
  paymentStatus: string;

  @Field()
  fulfillmentStatus: string;

  @Field(() => Float)
  subtotal: number;

  @Field(() => Float)
  taxAmount: number;

  @Field(() => Float)
  shippingAmount: number;

  @Field(() => Float)
  discountAmount: number;

  @Field(() => Float)
  totalAmount: number;

  @Field({ nullable: true })
  shippingAddressId?: string;

  @Field({ nullable: true })
  billingAddressId?: string;

  @Field({ nullable: true })
  paymentMethod?: string;

  @Field({ nullable: true })
  paymentIntentId?: string;

  @Field({ nullable: true })
  shippingMethod?: string;

  @Field({ nullable: true })
  trackingNumber?: string;

  @Field({ nullable: true })
  shippedAt?: Date;

  @Field({ nullable: true })
  deliveredAt?: Date;

  @Field()
  createdAt: Date;

  @Field()
  updatedAt: Date;

  @Field(() => [OrderItem])
  items: OrderItem[];
}

