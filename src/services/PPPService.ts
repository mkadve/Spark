/**
 * PPP (Purchasing Power Parity) Service
 * Detects user location and calculates region-specific pricing
 */

import axios from 'axios';
import { PPPMultiplier, PPPRegion, SubscriptionPlan, PricingTier, AddOn } from '../types/subscription';
import { PPP_MULTIPLIERS, SUBSCRIPTION_TIERS, ADD_ONS, applyCharmPricing, convertToINR } from '../config/pricing';

export class PPPService {
  private static instance: PPPService;
  private cachedRegion: PPPRegion | null = null;
  private cachedCountryCode: string | null = null;

  private constructor() {}

  static getInstance(): PPPService {
    if (!PPPService.instance) {
      PPPService.instance = new PPPService();
    }
    return PPPService.instance;
  }

  /**
   * Detect user's country via IP geolocation
   */
  async detectCountry(): Promise<string> {
    if (this.cachedCountryCode) {
      return this.cachedCountryCode;
    }

    try {
      // Using ipapi.co for geolocation (free tier available)
      const response = await axios.get('https://ipapi.co/json/');
      this.cachedCountryCode = response.data.country_code;
      return this.cachedCountryCode;
    } catch (error) {
      console.error('Failed to detect country:', error);
      // Fallback to tier1 (US) if detection fails
      this.cachedCountryCode = 'US';
      return 'US';
    }
  }

  /**
   * Get PPP region based on country code
   */
  async getPPPRegion(): Promise<PPPRegion> {
    if (this.cachedRegion) {
      return this.cachedRegion;
    }

    const countryCode = await this.detectCountry();
    
    for (const multiplier of PPP_MULTIPLIERS) {
      if (multiplier.countries.includes(countryCode)) {
        this.cachedRegion = multiplier.region;
        return multiplier.region;
      }
    }

    // Default to tier1 if country not found
    this.cachedRegion = 'tier1';
    return 'tier1';
  }

  /**
   * Get multiplier data for a region
   */
  getMultiplierData(region: PPPRegion): PPPMultiplier {
    const multiplier = PPP_MULTIPLIERS.find(m => m.region === region);
    if (!multiplier) {
      throw new Error(`Invalid PPP region: ${region}`);
    }
    return multiplier;
  }

  /**
   * Calculate price for subscription tier based on region
   */
  calculateSubscriptionPrice(tier: PricingTier, region: PPPRegion): number {
    const multiplierData = this.getMultiplierData(region);
    const basePrice = tier.basePriceUSD * multiplierData.multiplier;

    // Apply currency-specific pricing
    if (multiplierData.currency === 'INR') {
      return convertToINR(tier.basePriceUSD * multiplierData.multiplier);
    }

    return applyCharmPricing(basePrice);
  }

  /**
   * Calculate price for add-on based on region
   */
  calculateAddOnPrice(addOn: AddOn, region: PPPRegion): number {
    const multiplierData = this.getMultiplierData(region);
    const basePrice = addOn.basePriceUSD * multiplierData.multiplier;

    if (multiplierData.currency === 'INR') {
      return convertToINR(addOn.basePriceUSD * multiplierData.multiplier);
    }

    return applyCharmPricing(basePrice);
  }

  /**
   * Get all subscription plans with region-specific pricing
   */
  async getSubscriptionPlans(): Promise<SubscriptionPlan[]> {
    const region = await this.getPPPRegion();
    const multiplierData = this.getMultiplierData(region);

    return SUBSCRIPTION_TIERS.map(tier => ({
      tier: tier.tier,
      price: this.calculateSubscriptionPrice(tier, region),
      currency: multiplierData.currency,
      currencySymbol: multiplierData.currencySymbol,
      region,
      billingPeriod: 'monthly' as const,
      features: tier.features,
      displayName: tier.displayName,
      emoji: tier.emoji,
    }));
  }

  /**
   * Get specific subscription plan with pricing
   */
  async getSubscriptionPlan(tierName: string): Promise<SubscriptionPlan | null> {
    const plans = await this.getSubscriptionPlans();
    return plans.find(p => p.tier === tierName) || null;
  }

  /**
   * Get all add-ons with region-specific pricing
   */
  async getAddOns(): Promise<Array<AddOn & { price: number; currency: string; currencySymbol: string }>> {
    const region = await this.getPPPRegion();
    const multiplierData = this.getMultiplierData(region);

    return ADD_ONS.map(addOn => ({
      ...addOn,
      price: this.calculateAddOnPrice(addOn, region),
      currency: multiplierData.currency,
      currencySymbol: multiplierData.currencySymbol,
    }));
  }

  /**
   * Format price for display
   */
  formatPrice(price: number, currency: string, currencySymbol: string): string {
    if (currency === 'INR') {
      return `${currencySymbol}${Math.round(price)}`;
    }
    return `${currencySymbol}${price.toFixed(2)}`;
  }

  /**
   * Get pricing label for UI
   */
  async getPricingLabel(): Promise<string> {
    const countryCode = await this.detectCountry();
    const region = await this.getPPPRegion();
    const multiplierData = this.getMultiplierData(region);

    const countryFlags: Record<string, string> = {
      'US': '🇺🇸', 'GB': '🇬🇧', 'IN': '🇮🇳', 'CA': '🇨🇦', 
      'AU': '🇦🇺', 'SG': '🇸🇬', 'BR': '🇧🇷', 'MX': '🇲🇽',
    };

    const flag = countryFlags[countryCode] || '🌍';
    return `Price auto-adjusted for your country ${flag}`;
  }

  /**
   * Clear cache (useful for testing different regions)
   */
  clearCache(): void {
    this.cachedRegion = null;
    this.cachedCountryCode = null;
  }
}

export const pppService = PPPService.getInstance();
