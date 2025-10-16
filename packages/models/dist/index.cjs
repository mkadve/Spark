"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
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
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  getDb: () => getDb,
  initializeFirestore: () => initializeFirestore,
  writeRewardPurchase: () => writeRewardPurchase,
  writeSubscription: () => writeSubscription
});
module.exports = __toCommonJS(index_exports);

// src/firestore.ts
var import_firebase_admin = __toESM(require("firebase-admin"), 1);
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
  if (import_firebase_admin.default.apps.length === 0) {
    import_firebase_admin.default.initializeApp({
      credential: import_firebase_admin.default.credential.cert({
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
    return import_firebase_admin.default.firestore();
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  getDb,
  initializeFirestore,
  writeRewardPurchase,
  writeSubscription
});
