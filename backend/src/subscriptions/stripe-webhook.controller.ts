// backend/src/subscriptions/stripe-webhook.controller.ts
import { Controller, Post, RawBody, Header } from '@nestjs/common';
import { Request } from 'express';
import { Stripe } from 'stripe';
import { SubscriptionsService } from './subscriptions.service';

@Controller('webhook')
export class StripeWebhookController {
  constructor(private subscriptionsService: SubscriptionsService) {}

  @Post('stripe')
  async handleWebhook(
    @RawBody() rawBody: Buffer,
    @Header('stripe-signature') signature: string,
  ) {
    const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;
    let event: Stripe.Event;

    try {
      event = Stripe.webhooks.constructEvent(rawBody, signature, endpointSecret);
    } catch (err) {
      throw new Error(`Webhook signature verification failed.`);
    }

    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object as Stripe.Checkout.Session;
        await this.subscriptionsService.handleCheckoutSession(session);
        break;
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
        const sub = event.data.object as Stripe.Subscription;
        await this.subscriptionsService.updateSubscriptionStatus(sub);
        break;
      default:
        console.log(`Unhandled event type ${event.type}`);
    }

    return { received: true };
  }
}