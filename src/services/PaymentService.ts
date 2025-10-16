/**
 * Payment Service - Razorpay & Stripe Integration
 * Handles payment processing for subscriptions and add-ons
 */

import RazorpayCheckout from 'react-native-razorpay';
import { initStripe, useStripe } from '@stripe/stripe-react-native';
import { PPPRegion, Purchase } from '../types/subscription';
import { firestoreService } from './FirestoreService';

export interface PaymentConfig {
  razorpayKeyId: string;
  stripePublishableKey: string;
}

export interface PaymentRequest {
  userId: string;
  amount: number;
  currency: string;
  itemId: string;
  itemType: 'subscription' | 'addon';
  region: PPPRegion;
  description: string;
  metadata?: Record<string, any>;
}

export class PaymentService {
  private static instance: PaymentService;
  private razorpayKeyId: string = '';
  private stripePublishableKey: string = '';

  private constructor() {}

  static getInstance(): PaymentService {
    if (!PaymentService.instance) {
      PaymentService.instance = new PaymentService();
    }
    return PaymentService.instance;
  }

  /**
   * Initialize payment service with keys
   */
  async initialize(config: PaymentConfig): Promise<void> {
    this.razorpayKeyId = config.razorpayKeyId;
    this.stripePublishableKey = config.stripePublishableKey;

    // Initialize Stripe
    await initStripe({
      publishableKey: config.stripePublishableKey,
      merchantIdentifier: 'merchant.com.spark',
    });
  }

  /**
   * Process payment via Razorpay (India & Tier 3)
   */
  async processRazorpayPayment(request: PaymentRequest): Promise<Purchase> {
    const purchaseId = await firestoreService.createPurchase({
      userId: request.userId,
      itemId: request.itemId,
      itemType: request.itemType,
      price: request.amount,
      currency: request.currency,
      paymentMethod: 'razorpay',
      status: 'pending',
      createdAt: new Date(),
      metadata: request.metadata,
    });

    try {
      const options = {
        description: request.description,
        image: 'https://spark.app/logo.png', // Replace with actual logo URL
        currency: request.currency,
        key: this.razorpayKeyId,
        amount: Math.round(request.amount * 100), // Convert to paise
        name: 'Spark',
        prefill: {
          email: request.metadata?.email || '',
          contact: request.metadata?.phone || '',
        },
        theme: { color: '#FF6B9D' }, // Spark pink
      };

      const data = await RazorpayCheckout.open(options);
      
      // Payment successful
      await firestoreService.updatePurchaseStatus(purchaseId, 'completed');

      return {
        id: purchaseId,
        userId: request.userId,
        itemId: request.itemId,
        itemType: request.itemType,
        price: request.amount,
        currency: request.currency,
        paymentMethod: 'razorpay',
        status: 'completed',
        createdAt: new Date(),
        metadata: {
          ...request.metadata,
          razorpayPaymentId: data.razorpay_payment_id,
          razorpayOrderId: data.razorpay_order_id,
        },
      };
    } catch (error: any) {
      console.error('Razorpay payment failed:', error);
      await firestoreService.updatePurchaseStatus(purchaseId, 'failed');
      throw new Error(`Payment failed: ${error.description || error.message}`);
    }
  }

  /**
   * Process payment via Stripe (Global - Tier 1 & 2)
   */
  async processStripePayment(request: PaymentRequest): Promise<Purchase> {
    const purchaseId = await firestoreService.createPurchase({
      userId: request.userId,
      itemId: request.itemId,
      itemType: request.itemType,
      price: request.amount,
      currency: request.currency,
      paymentMethod: 'stripe',
      status: 'pending',
      createdAt: new Date(),
      metadata: request.metadata,
    });

    try {
      // Note: In production, you'd create payment intent on your backend
      // This is a simplified version
      const paymentIntentClientSecret = await this.createStripePaymentIntent(request);

      // Process payment using Stripe SDK
      // const { error, paymentIntent } = await confirmPayment(paymentIntentClientSecret, {
      //   type: 'Card',
      // });

      // For now, marking as completed (implement actual Stripe flow)
      await firestoreService.updatePurchaseStatus(purchaseId, 'completed');

      return {
        id: purchaseId,
        userId: request.userId,
        itemId: request.itemId,
        itemType: request.itemType,
        price: request.amount,
        currency: request.currency,
        paymentMethod: 'stripe',
        status: 'completed',
        createdAt: new Date(),
        metadata: request.metadata,
      };
    } catch (error: any) {
      console.error('Stripe payment failed:', error);
      await firestoreService.updatePurchaseStatus(purchaseId, 'failed');
      throw new Error(`Payment failed: ${error.message}`);
    }
  }

  /**
   * Create Stripe payment intent (backend call)
   */
  private async createStripePaymentIntent(request: PaymentRequest): Promise<string> {
    // In production, call your backend API to create payment intent
    // Example:
    // const response = await fetch('https://api.spark.app/create-payment-intent', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify({
    //     amount: request.amount * 100, // Convert to cents
    //     currency: request.currency,
    //     metadata: request.metadata,
    //   }),
    // });
    // const { clientSecret } = await response.json();
    // return clientSecret;

    // Placeholder for demo
    return 'pi_placeholder_client_secret';
  }

  /**
   * Process payment based on region
   */
  async processPayment(request: PaymentRequest): Promise<Purchase> {
    // Use Razorpay for tier3 (India, etc.), Stripe for others
    if (request.region === 'tier3') {
      return this.processRazorpayPayment(request);
    } else {
      return this.processStripePayment(request);
    }
  }

  /**
   * Initiate subscription purchase
   */
  async purchaseSubscription(
    userId: string,
    tierId: string,
    price: number,
    currency: string,
    region: PPPRegion,
    metadata?: Record<string, any>
  ): Promise<Purchase> {
    return this.processPayment({
      userId,
      amount: price,
      currency,
      itemId: tierId,
      itemType: 'subscription',
      region,
      description: `Spark ${tierId} Subscription`,
      metadata,
    });
  }

  /**
   * Purchase add-on
   */
  async purchaseAddOn(
    userId: string,
    addOnId: string,
    price: number,
    currency: string,
    region: PPPRegion,
    metadata?: Record<string, any>
  ): Promise<Purchase> {
    return this.processPayment({
      userId,
      amount: price,
      currency,
      itemId: addOnId,
      itemType: 'addon',
      region,
      description: `Spark Add-on: ${addOnId}`,
      metadata,
    });
  }

  /**
   * Process refund (admin function)
   */
  async processRefund(purchaseId: string): Promise<void> {
    // Implement refund logic via Razorpay/Stripe APIs
    await firestoreService.updatePurchaseStatus(purchaseId, 'refunded');
  }
}

export const paymentService = PaymentService.getInstance();
