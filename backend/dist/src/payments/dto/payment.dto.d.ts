export declare class CreatePaymentIntentInput {
    orderId: string;
}
export declare class ConfirmPaymentInput {
    paymentIntentId: string;
}
export declare class ProcessRefundInput {
    orderId: string;
    amount?: number;
}
export declare class PaymentIntentResponse {
    clientSecret: string;
    paymentIntentId: string;
}
export declare class PaymentConfirmationResponse {
    success: boolean;
    orderId?: string;
    status?: string;
}
export declare class RefundResponse {
    refundId: string;
    amount: number;
    status: string;
}
