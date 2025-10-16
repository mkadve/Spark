/**
 * Subscription Types & Models for Spark PPP System
 */

export type SubscriptionTier = 'free' | 'spark_plus' | 'spark_x' | 'spark_club';

export type PPPRegion = 'tier1' | 'tier2' | 'tier3';

export interface PPPMultiplier {
  region: PPPRegion;
  multiplier: number;
  countries: string[];
  currency: string;
  currencySymbol: string;
}

export interface PricingTier {
  tier: SubscriptionTier;
  basePriceUSD: number;
  features: SubscriptionFeature[];
  displayName: string;
  emoji: string;
}

export interface SubscriptionFeature {
  id: string;
  name: string;
  description: string;
  available: boolean;
  premium?: boolean;
}

export interface SubscriptionPlan {
  tier: SubscriptionTier;
  price: number;
  currency: string;
  currencySymbol: string;
  region: PPPRegion;
  billingPeriod: 'monthly' | 'yearly';
  features: SubscriptionFeature[];
  displayName: string;
  emoji: string;
}

export interface UserSubscription {
  userId: string;
  tier: SubscriptionTier;
  status: 'active' | 'cancelled' | 'expired' | 'trial';
  startDate: Date;
  endDate: Date;
  autoRenew: boolean;
  paymentMethod: 'razorpay' | 'stripe';
  region: PPPRegion;
  price: number;
  currency: string;
}

export interface AddOn {
  id: string;
  name: string;
  description: string;
  basePriceUSD: number;
  type: 'one_time' | 'consumable' | 'duration';
  emoji: string;
  duration?: number; // in hours for time-based add-ons
}

export interface RewardStore {
  coins: number;
  xp: number;
  streak: number;
  ownedAddOns: string[];
  purchaseHistory: Purchase[];
}

export interface Purchase {
  id: string;
  userId: string;
  itemId: string;
  itemType: 'subscription' | 'addon';
  price: number;
  currency: string;
  paymentMethod: string;
  status: 'pending' | 'completed' | 'failed' | 'refunded';
  createdAt: Date;
  metadata?: Record<string, any>;
}

export interface ConversionTrigger {
  type: 'chat_limit' | 'spark_limit' | 'feature_lock' | 'streak_warning' | 'upgrade_suggestion';
  timestamp: Date;
  context: Record<string, any>;
}
