export declare class OrderItemInput {
    productId: string;
    variantId?: string;
    quantity: number;
}
export declare class CreateOrderInput {
    items: OrderItemInput[];
    shippingAddressId?: string;
    billingAddressId?: string;
}
export declare class OrderItem {
    id: string;
    productId: string;
    variantId?: string;
    quantity: number;
    price: number;
    totalPrice: number;
    createdAt: Date;
    updatedAt: Date;
}
export declare class Order {
    id: string;
    orderNumber: string;
    userId: string;
    status: string;
    paymentStatus: string;
    fulfillmentStatus: string;
    subtotal: number;
    taxAmount: number;
    shippingAmount: number;
    discountAmount: number;
    totalAmount: number;
    shippingAddressId?: string;
    billingAddressId?: string;
    paymentMethod?: string;
    paymentIntentId?: string;
    shippingMethod?: string;
    trackingNumber?: string;
    shippedAt?: Date;
    deliveredAt?: Date;
    createdAt: Date;
    updatedAt: Date;
    items: OrderItem[];
}
