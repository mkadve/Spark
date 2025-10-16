type RegionTier = 'tier1' | 'tier2' | 'tier3';
declare const tiers: {
    readonly spark_plus: {
        readonly baseUSD: 0.99;
        readonly inr: 59;
    };
    readonly spark_x: {
        readonly baseUSD: 2.99;
        readonly inr: 179;
    };
    readonly spark_club: {
        readonly baseUSD: 6.99;
        readonly inr: 399;
    };
};
type PlanId = keyof typeof tiers;
declare const PPP_MULTIPLIERS: Record<RegionTier, number>;
type Currency = 'USD' | 'EUR' | 'GBP' | 'INR' | 'BRL' | 'MXN' | 'IDR' | 'NGN';
declare function inferRegionFromIp(ip: string): Promise<RegionTier>;
declare function resolveCurrencyForRegion(region: RegionTier): Currency;
declare function formatMoney(amount: number, currency: Currency): string;
declare function pricingForRegion(region: RegionTier, currency: Currency): ({
    planId: "spark_plus" | "spark_x" | "spark_club";
    currency: "INR";
    amount: number;
    display: string;
} | {
    planId: "spark_plus" | "spark_x" | "spark_club";
    currency: "USD" | "EUR" | "GBP" | "BRL" | "MXN" | "IDR" | "NGN";
    amount: number;
    display: string;
})[];
type PricingEntry = ReturnType<typeof pricingForRegion>[number];

export { type Currency, PPP_MULTIPLIERS, type PlanId, type PricingEntry, type RegionTier, formatMoney, inferRegionFromIp, pricingForRegion, resolveCurrencyForRegion, tiers };
