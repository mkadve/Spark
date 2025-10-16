// src/firestore.ts
import admin from "firebase-admin";
var initialized = false;
function initializeFirestore() {
  if (initialized) return;
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  if (!projectId || !clientEmail || !privateKey) {
    console.warn("[firestore] Missing credentials; running in mock mode");
    initialized = true;
    return;
  }
  if (admin.apps.length === 0) {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId,
        clientEmail,
        privateKey
      })
    });
  }
  initialized = true;
}
function getDb() {
  if (!initialized) initializeFirestore();
  try {
    return admin.firestore();
  } catch {
    return null;
  }
}
async function writeSubscription(record) {
  const db = getDb();
  if (!db) return;
  const ref = db.collection("subscriptions").doc();
  const now = Date.now();
  await ref.set({ ...record, createdAt: now, updatedAt: now });
}
async function writeRewardPurchase(record) {
  const db = getDb();
  if (!db) return;
  const ref = db.collection("transactions").doc();
  await ref.set({ ...record, createdAt: Date.now() });
}
export {
  getDb,
  initializeFirestore,
  writeRewardPurchase,
  writeSubscription
};
