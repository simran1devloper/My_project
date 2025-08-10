import { Controller, Post, Headers, Body, RawBodyRequest, Req } from '@nestjs/common';
import { PaymentService } from '../payments/payment.service';

@Controller('webhooks')
export class WebhookController {
  constructor(private paymentService: PaymentService) {}

  @Post('stripe')
  async handleStripeWebhook(
    @Headers('stripe-signature') signature: string,
    @Req() req: RawBodyRequest<Request>,
  ) {
    const payload = req.rawBody;
    
    if (!payload) {
      throw new Error('No payload received');
    }

    const result = await this.paymentService.handleWebhook(signature, payload);
    
    return {
      received: true,
      processed: result.processed,
      eventType: result.eventType || null,
      error: result.error || null,
    };
  }
}

