/**
 * PPP Pricing Configuration
 * Base prices and regional multipliers
 */

import { PPPMultiplier, PricingTier, AddOn } from '../types/subscription';

// PPP Region Multipliers
export const PPP_MULTIPLIERS: PPPMultiplier[] = [
  {
    region: 'tier1',
    multiplier: 1.0,
    countries: ['US', 'GB', 'DE', 'FR', 'CA', 'AU', 'NL', 'SE', 'NO', 'DK', 'CH', 'IE'],
    currency: 'USD',
    currencySymbol: '$',
  },
  {
    region: 'tier2',
    multiplier: 0.6,
    countries: ['SG', 'MY', 'TH', 'ID', 'PH', 'VN', 'MX', 'BR', 'AR', 'CL', 'CO', 'PE'],
    currency: 'USD',
    currencySymbol: '$',
  },
  {
    region: 'tier3',
    multiplier: 0.2,
    countries: ['IN', 'BD', 'PK', 'NG', 'KE', 'GH', 'EG', 'ZA', 'LK'],
    currency: 'INR',
    currencySymbol: '₹',
  },
];

// Subscription Tiers with Base USD Pricing
export const SUBSCRIPTION_TIERS: PricingTier[] = [
  {
    tier: 'free',
    basePriceUSD: 0,
    displayName: 'Free',
    emoji: '🧡',
    features: [
      { id: 'sparks_daily', name: '1 Spark/day', description: 'One connection per day', available: true },
      { id: 'chat_limited', name: 'Limited chat', description: '48h expiry on conversations', available: true },
      { id: 'basic_zones', name: 'Basic IRL Zones', description: 'Access to local meetup zones', available: true },
      { id: 'reflection', name: 'Reflection journaling', description: 'Daily mood tracking', available: true },
      { id: 'unlimited_sparks', name: 'Unlimited Sparks', description: 'Connect without limits', available: false, premium: true },
      { id: 'xp_boost', name: 'XP Boost', description: '2x progression speed', available: false, premium: true },
    ],
  },
  {
    tier: 'spark_plus',
    basePriceUSD: 2.99,
    displayName: 'Spark+',
    emoji: '💎',
    features: [
      { id: 'sparks_daily', name: '3 Sparks/day', description: 'Three connections per day', available: true },
      { id: 'chat_unlimited', name: 'Unlimited chat duration', description: 'No expiry on conversations', available: true },
      { id: 'xp_boost', name: 'XP +2x progression', description: 'Level up faster', available: true },
      { id: 'mood_themes', name: 'Spark Mood Themes', description: 'Animated profile frames', available: true },
      { id: 'event_pass', name: '1 free event pass/month', description: 'Monthly IRL event access', available: true },
      { id: 'ai_reflection', name: 'AI Reflection summary', description: 'Advanced insights unlocked', available: true },
    ],
  },
  {
    tier: 'spark_x',
    basePriceUSD: 4.99,
    displayName: 'SparkX',
    emoji: '💫',
    features: [
      { id: 'all_plus', name: 'All Spark+ perks', description: 'Everything from Spark+', available: true },
      { id: 'early_events', name: 'Early event access', description: 'Priority booking for premium events', available: true },
      { id: 'compatibility', name: 'Advanced compatibility', description: 'Deep compatibility insights', available: true },
      { id: 'aura_custom', name: 'Aura color customization', description: 'Personalize your vibe', available: true },
      { id: 'mood_graph', name: 'Mood graph history', description: 'AI relationship insights', available: true },
      { id: 'event_passes', name: '2 free event passes/month', description: 'Double the IRL opportunities', available: true },
    ],
  },
  {
    tier: 'spark_club',
    basePriceUSD: 9.99,
    displayName: 'SparkClub',
    emoji: '🌈',
    features: [
      { id: 'all_sparkx', name: 'Everything in SparkX', description: 'All premium features', available: true },
      { id: 'curated_nights', name: 'Curated IRL Spark Nights', description: 'Exclusive invitation-only events', available: true },
      { id: 'verified_badge', name: 'Verified badge boost', description: 'Stand out with verification', available: true },
      { id: 'ai_coach', name: '1:1 AI coach', description: 'Personalized relationship feedback', available: true },
      { id: 'exclusive_lounges', name: 'Exclusive community', description: 'Private lounges & leaderboard', available: true },
    ],
  },
];

// Add-Ons / Micro-Transactions (Base USD Pricing)
export const ADD_ONS: AddOn[] = [
  {
    id: 'respark',
    name: 'Re-Spark',
    description: 'Reconnect with an expired match',
    basePriceUSD: 0.99,
    type: 'one_time',
    emoji: '🔄',
  },
  {
    id: 'mood_skin',
    name: 'MoodSkin',
    description: 'Exclusive profile theme',
    basePriceUSD: 0.99,
    type: 'one_time',
    emoji: '🎨',
  },
  {
    id: 'event_pass_basic',
    name: 'Event Pass (Basic)',
    description: 'Local meetup access',
    basePriceUSD: 2.99,
    type: 'one_time',
    emoji: '🎫',
  },
  {
    id: 'event_pass_premium',
    name: 'Event Pass (Premium)',
    description: 'Premium curated event',
    basePriceUSD: 5.99,
    type: 'one_time',
    emoji: '🎟️',
  },
  {
    id: 'xp_boost_24h',
    name: 'XP Boost (24h)',
    description: '3× progress boost for 24 hours',
    basePriceUSD: 1.49,
    type: 'duration',
    duration: 24,
    emoji: '⚡',
  },
  {
    id: 'ai_coach_session',
    name: 'Reflection AI Coach',
    description: 'One personalized feedback session',
    basePriceUSD: 1.99,
    type: 'one_time',
    emoji: '🧠',
  },
];

// Charm Pricing Algorithm (Round to .99 or .49)
export const applyCharmPricing = (price: number): number => {
  const rounded = Math.floor(price);
  
  // For prices ending in .X9 range, use .99
  if (price >= rounded + 0.5) {
    return rounded + 0.99;
  }
  // For prices in .X0-.49 range, use .49
  return rounded + 0.49;
};

// Currency conversion for INR (Tier 3)
export const convertToINR = (usdPrice: number): number => {
  const conversionRate = 83; // USD to INR approximate rate
  const inrPrice = usdPrice * conversionRate;
  
  // Round to nearest 9 for psychological pricing
  const base = Math.floor(inrPrice / 10) * 10;
  return base + 9;
};
