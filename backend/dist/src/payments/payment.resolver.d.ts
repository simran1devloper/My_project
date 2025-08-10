import { PaymentService } from './payment.service';
import { CreatePaymentIntentInput, ConfirmPaymentInput, ProcessRefundInput, PaymentIntentResponse, PaymentConfirmationResponse, RefundResponse } from './dto/payment.dto';
export declare class PaymentResolver {
    private paymentService;
    constructor(paymentService: PaymentService);
    createPaymentIntent(input: CreatePaymentIntentInput, context: any): Promise<PaymentIntentResponse>;
    confirmPayment(input: ConfirmPaymentInput): Promise<PaymentConfirmationResponse>;
    processRefund(input: ProcessRefundInput): Promise<RefundResponse>;
}
