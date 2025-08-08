// Stripe Checkout Session Creation
import Stripe from 'stripe';

@Injectable()
export class StripeService {
  private stripe = new Stripe(process.env.STRIPE_SECRET_KEY, { apiVersion: '2023-10-16' });

  async createCheckoutSession(userId: string, plan: 'premium' | 'platinum') {
    const priceId = plan === 'premium' ? 'price_premium' : 'price_platinum';

    const session = await this.stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: 'user@example.com', // replace with real email
      line_items: [{ price: priceId, quantity: 1 }],
      mode: 'subscription',
      success_url: `${process.env.FRONTEND_URL}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/cancel`,
      metadata: { userId },
    });

    return session;
  }
}