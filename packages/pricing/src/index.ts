import { z } from 'zod';

export type RegionTier = 'tier1' | 'tier2' | 'tier3';

export const tiers = {
  spark_plus: { baseUSD: 0.99, inr: 59 },
  spark_x: { baseUSD: 2.99, inr: 179 },
  spark_club: { baseUSD: 6.99, inr: 399 },
} as const;

export type PlanId = keyof typeof tiers;

export const PPP_MULTIPLIERS: Record<RegionTier, number> = {
  tier1: 1.0, // US, EU, UK
  tier2: 0.6, // SEA, LATAM
  tier3: 0.2, // India, Africa
};

export type Currency = 'USD' | 'EUR' | 'GBP' | 'INR' | 'BRL' | 'MXN' | 'IDR' | 'NGN';

const currencySymbol: Record<Currency, string> = {
  USD: '$',
  EUR: '€',
  GBP: '£',
  INR: '₹',
  BRL: 'R$',
  MXN: '$',
  IDR: 'Rp',
  NGN: '₦',
};

export function inferRegionFromIp(ip: string): Promise<RegionTier> {
  // NOTE: Stub for now; replace with GeoIP service (e.g., ipinfo, ipdata)
  // Defaults to tier3 for development to lower price barrier
  return Promise.resolve('tier3');
}

export function resolveCurrencyForRegion(region: RegionTier): Currency {
  switch (region) {
    case 'tier1':
      return 'USD';
    case 'tier2':
      return 'USD';
    case 'tier3':
      return 'INR';
    default:
      return 'USD';
  }
}

function readExchangeRates(): Record<Currency | 'USD', number> {
  try {
    const raw = process.env.PRICING_EXCHANGE_RATES;
    if (!raw) return { USD: 1 } as any;
    return JSON.parse(raw);
  } catch {
    return { USD: 1 } as any;
  }
}

function roundPsych(value: number, currency: Currency): number {
  // psychological 9-ending rounding
  if (currency === 'INR') {
    // round near 9 or 99 boundaries for INR
    if (value < 100) return Math.max(19, Math.round(value / 10) * 10 - 1);
    return Math.round(value / 10) * 10 - 1;
  }
  const cents = Math.max(0.49, 0.99); // ensure .99
  return Math.floor(value) + 0.99;
}

export function formatMoney(amount: number, currency: Currency): string {
  const symbol = currencySymbol[currency];
  if (currency === 'USD' || currency === 'MXN') return `${symbol}${amount.toFixed(2)}`;
  if (currency === 'INR') return `${symbol}${Math.round(amount)}`;
  return `${symbol}${amount.toFixed(2)}`;
}

export function pricingForRegion(region: RegionTier, currency: Currency) {
  const rates = readExchangeRates();
  const usdToCurrency = rates[currency] ?? 1;
  const multiplier = PPP_MULTIPLIERS[region];

  const entries = Object.entries(tiers) as [PlanId, { baseUSD: number; inr: number }][];
  return entries.map(([planId, plan]) => {
    let amountUSD = plan.baseUSD * multiplier;

    // India special case: use INR baseline when region tier3 and INR currency
    if (currency === 'INR') {
      const approx = roundPsych(plan.inr, 'INR');
      return {
        planId,
        currency,
        amount: approx,
        display: formatMoney(approx, 'INR'),
      };
    }

    const rawConverted = amountUSD * usdToCurrency;
    const rounded = roundPsych(rawConverted, currency);
    return {
      planId,
      currency,
      amount: rounded,
      display: formatMoney(rounded, currency),
    };
  });
}

export type PricingEntry = ReturnType<typeof pricingForRegion>[number];

// Add-ons / Micro-transactions
export type AddOnId = 'respark' | 'moodskin' | 'event_pass_basic' | 'event_pass_premium' | 'xp_boost_24h' | 'reflection_ai_session';

export const addons = {
  respark: { baseUSD: 0.39, inr: 19 },
  moodskin: { baseUSD: 0.49, inr: 29 },
  event_pass_basic: { baseUSD: 1.49, inr: 99 },
  event_pass_premium: { baseUSD: 3.99, inr: 299 },
  xp_boost_24h: { baseUSD: 0.69, inr: 39 },
  reflection_ai_session: { baseUSD: 0.89, inr: 49 },
} as const satisfies Record<AddOnId, { baseUSD: number; inr: number }>;

export function addonsForRegion(region: RegionTier, currency: Currency) {
  const rates = readExchangeRates();
  const usdToCurrency = rates[currency] ?? 1;
  const multiplier = PPP_MULTIPLIERS[region];
  return (Object.entries(addons) as [AddOnId, { baseUSD: number; inr: number }][]).map(([id, a]) => {
    if (currency === 'INR') {
      const amt = roundPsych(a.inr, 'INR');
      return { id, currency, amount: amt, display: formatMoney(amt, 'INR') };
    }
    const raw = a.baseUSD * multiplier * usdToCurrency;
    const amt = roundPsych(raw, currency);
    return { id, currency, amount: amt, display: formatMoney(amt, currency) };
  });
}

export type AddOnPricingEntry = ReturnType<typeof addonsForRegion>[number];
