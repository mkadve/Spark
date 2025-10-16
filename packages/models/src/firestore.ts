import admin from 'firebase-admin';

let initialized = false;

export function initializeFirestore(): void {
  if (initialized) return;
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n');

  if (!projectId || !clientEmail || !privateKey) {
    console.warn('[firestore] Missing credentials; running in mock mode');
    initialized = true;
    return;
  }

  if (admin.apps.length === 0) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey,
      }),
    });
  }
  initialized = true;
}

export function getDb(): FirebaseFirestore.Firestore | null {
  if (!initialized) initializeFirestore();
  try {
    return admin.firestore();
  } catch {
    return null;
  }
}

export type SubscriptionTier = 'spark_plus' | 'spark_x' | 'spark_club';

export interface SubscriptionRecord {
  userId: string;
  tier: SubscriptionTier;
  region: string; // iso country or custom region id
  currency: string;
  amount: number;
  status: 'active' | 'canceled' | 'incomplete' | 'trialing' | 'past_due';
  provider: 'stripe' | 'razorpay';
  providerRef: string; // checkout or subscription id
  createdAt: number;
  updatedAt: number;
}

export async function writeSubscription(record: SubscriptionRecord): Promise<void> {
  const db = getDb();
  if (!db) return; // noop in mock mode
  const ref = db.collection('subscriptions').doc();
  const now = Date.now();
  await ref.set({ ...record, createdAt: now, updatedAt: now });
}

export interface RewardPurchaseRecord {
  userId: string;
  sku: string; // e.g., respark, moodskin, xp_boost
  currency: string;
  amount: number;
  provider: 'stripe' | 'razorpay';
  providerRef: string;
  createdAt: number;
}

export async function writeRewardPurchase(record: RewardPurchaseRecord): Promise<void> {
  const db = getDb();
  if (!db) return;
  const ref = db.collection('transactions').doc();
  await ref.set({ ...record, createdAt: Date.now() });
}
