"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  PPP_MULTIPLIERS: () => PPP_MULTIPLIERS,
  formatMoney: () => formatMoney,
  inferRegionFromIp: () => inferRegionFromIp,
  pricingForRegion: () => pricingForRegion,
  resolveCurrencyForRegion: () => resolveCurrencyForRegion,
  tiers: () => tiers
});
module.exports = __toCommonJS(index_exports);
var tiers = {
  spark_plus: { baseUSD: 0.99, inr: 59 },
  spark_x: { baseUSD: 2.99, inr: 179 },
  spark_club: { baseUSD: 6.99, inr: 399 }
};
var PPP_MULTIPLIERS = {
  tier1: 1,
  // US, EU, UK
  tier2: 0.6,
  // SEA, LATAM
  tier3: 0.2
  // India, Africa
};
var currencySymbol = {
  USD: "$",
  EUR: "\u20AC",
  GBP: "\xA3",
  INR: "\u20B9",
  BRL: "R$",
  MXN: "$",
  IDR: "Rp",
  NGN: "\u20A6"
};
function inferRegionFromIp(ip) {
  return Promise.resolve("tier3");
}
function resolveCurrencyForRegion(region) {
  switch (region) {
    case "tier1":
      return "USD";
    case "tier2":
      return "USD";
    case "tier3":
      return "INR";
    default:
      return "USD";
  }
}
function readExchangeRates() {
  try {
    const raw = process.env.PRICING_EXCHANGE_RATES;
    if (!raw) return { USD: 1 };
    return JSON.parse(raw);
  } catch {
    return { USD: 1 };
  }
}
function roundPsych(value, currency) {
  if (currency === "INR") {
    if (value < 100) return Math.max(19, Math.round(value / 10) * 10 - 1);
    return Math.round(value / 10) * 10 - 1;
  }
  const cents = Math.max(0.49, 0.99);
  return Math.floor(value) + 0.99;
}
function formatMoney(amount, currency) {
  const symbol = currencySymbol[currency];
  if (currency === "USD" || currency === "MXN") return `${symbol}${amount.toFixed(2)}`;
  if (currency === "INR") return `${symbol}${Math.round(amount)}`;
  return `${symbol}${amount.toFixed(2)}`;
}
function pricingForRegion(region, currency) {
  const rates = readExchangeRates();
  const usdToCurrency = rates[currency] ?? 1;
  const multiplier = PPP_MULTIPLIERS[region];
  const entries = Object.entries(tiers);
  return entries.map(([planId, plan]) => {
    let amountUSD = plan.baseUSD * multiplier;
    if (currency === "INR") {
      const approx = roundPsych(plan.inr, "INR");
      return {
        planId,
        currency,
        amount: approx,
        display: formatMoney(approx, "INR")
      };
    }
    const rawConverted = amountUSD * usdToCurrency;
    const rounded = roundPsych(rawConverted, currency);
    return {
      planId,
      currency,
      amount: rounded,
      display: formatMoney(rounded, currency)
    };
  });
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  PPP_MULTIPLIERS,
  formatMoney,
  inferRegionFromIp,
  pricingForRegion,
  resolveCurrencyForRegion,
  tiers
});
