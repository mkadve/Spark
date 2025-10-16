"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// src/index.ts
var import_config = require("dotenv/config");
var import_express = __toESM(require("express"), 1);
var import_cors = __toESM(require("cors"), 1);
var import_zod = require("zod");
var import_pricing = require("@spark/pricing");
var import_models = require("@spark/models");
var app = (0, import_express.default)();
app.use((0, import_cors.default)({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(import_express.default.json());
var port = Number(process.env.APPS_BACKEND_PORT || process.env.PORT || 4010);
(0, import_models.initializeFirestore)();
app.get("/health", (_req, res) => {
  res.json({ ok: true });
});
app.get("/pricing", async (req, res) => {
  try {
    const ip = req.headers["x-forwarded-for"]?.split(",")[0]?.trim() || req.socket.remoteAddress || "";
    const region = await (0, import_pricing.inferRegionFromIp)(ip);
    const currency = (0, import_pricing.resolveCurrencyForRegion)(region);
    const pricing = (0, import_pricing.pricingForRegion)(region, currency);
    const addOns = (0, import_pricing.addonsForRegion)(region, currency);
    res.json({ region, currency, tiers: pricing, addons: addOns });
  } catch (e) {
    res.status(500).json({ error: "Failed to resolve pricing" });
  }
});
var createSessionSchema = import_zod.z.object({
  userId: import_zod.z.string(),
  planId: import_zod.z.enum(["spark_plus", "spark_x", "spark_club"]),
  provider: import_zod.z.enum(["stripe", "razorpay"]).default("stripe"),
  region: import_zod.z.string().optional()
});
app.post("/subscriptions/session", async (req, res) => {
  const parsed = createSessionSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });
  const { userId, planId, provider, region: regionOverride } = parsed.data;
  const checkoutUrl = `https://checkout.example.com/${provider}?plan=${planId}&u=${userId}`;
  res.json({ checkoutUrl, provider, planId, region: regionOverride || "auto" });
});
app.post("/subscriptions/webhook/stripe", (_req, res) => {
  res.json({ received: true });
});
app.post("/subscriptions/webhook/razorpay", (_req, res) => {
  res.json({ received: true });
});
app.listen(port, () => {
  console.log(`[backend] listening on http://localhost:${port}`);
});
