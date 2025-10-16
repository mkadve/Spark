import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { z } from 'zod';

import { pricingForRegion, inferRegionFromIp, resolveCurrencyForRegion, tiers, addonsForRegion } from '@spark/pricing';
import { initializeFirestore } from '@spark/models';

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }));
app.use(express.json());

const port = Number(process.env.APPS_BACKEND_PORT || process.env.PORT || 4010);

initializeFirestore();

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.get('/pricing', async (req, res) => {
  try {
    const ip = (req.headers['x-forwarded-for'] as string)?.split(',')[0]?.trim() || req.socket.remoteAddress || '';
    const region = await inferRegionFromIp(ip);
    const currency = resolveCurrencyForRegion(region);
    const pricing = pricingForRegion(region, currency);
    const addOns = addonsForRegion(region, currency);
    res.json({ region, currency, tiers: pricing, addons: addOns });
  } catch (e) {
    res.status(500).json({ error: 'Failed to resolve pricing' });
  }
});

const createSessionSchema = z.object({
  userId: z.string(),
  planId: z.enum(['spark_plus', 'spark_x', 'spark_club']),
  provider: z.enum(['stripe', 'razorpay']).default('stripe'),
  region: z.string().optional(),
});

app.post('/subscriptions/session', async (req, res) => {
  const parsed = createSessionSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() });

  const { userId, planId, provider, region: regionOverride } = parsed.data;

  // TODO: integrate real providers; return stubbed URL for now
  const checkoutUrl = `https://checkout.example.com/${provider}?plan=${planId}&u=${userId}`;
  res.json({ checkoutUrl, provider, planId, region: regionOverride || 'auto' });
});

app.post('/subscriptions/webhook/stripe', (_req, res) => {
  // TODO: verify and write to Firestore
  res.json({ received: true });
});

app.post('/subscriptions/webhook/razorpay', (_req, res) => {
  // TODO: verify and write to Firestore
  res.json({ received: true });
});

app.listen(port, () => {
  console.log(`[backend] listening on http://localhost:${port}`);
});
