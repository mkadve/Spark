/**
 * Firestore Service for Subscription & Payment Management
 * Handles all database operations for subscriptions, purchases, and user data
 */

import firestore from '@react-native-firebase/firestore';
import { UserSubscription, Purchase, RewardStore, ConversionTrigger, SubscriptionTier } from '../types/subscription';
import { StreakData } from './StreakService';

export class FirestoreService {
  private static instance: FirestoreService;
  private db = firestore();

  private constructor() {}

  static getInstance(): FirestoreService {
    if (!FirestoreService.instance) {
      FirestoreService.instance = new FirestoreService();
    }
    return FirestoreService.instance;
  }

  // ==================== SUBSCRIPTION OPERATIONS ====================

  /**
   * Get user's current subscription
   */
  async getUserSubscription(userId: string): Promise<UserSubscription | null> {
    try {
      const doc = await this.db.collection('subscriptions').doc(userId).get();
      if (!doc.exists) {
        return null;
      }
      return {
        ...doc.data(),
        startDate: doc.data()?.startDate?.toDate(),
        endDate: doc.data()?.endDate?.toDate(),
      } as UserSubscription;
    } catch (error) {
      console.error('Error fetching subscription:', error);
      return null;
    }
  }

  /**
   * Create or update user subscription
   */
  async updateUserSubscription(subscription: UserSubscription): Promise<void> {
    try {
      await this.db.collection('subscriptions').doc(subscription.userId).set({
        ...subscription,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      }, { merge: true });
    } catch (error) {
      console.error('Error updating subscription:', error);
      throw error;
    }
  }

  /**
   * Cancel subscription (set to non-renewing)
   */
  async cancelSubscription(userId: string): Promise<void> {
    try {
      await this.db.collection('subscriptions').doc(userId).update({
        autoRenew: false,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });
    } catch (error) {
      console.error('Error cancelling subscription:', error);
      throw error;
    }
  }

  /**
   * Check if user has active subscription
   */
  async hasActiveSubscription(userId: string, tier?: SubscriptionTier): Promise<boolean> {
    const subscription = await this.getUserSubscription(userId);
    if (!subscription) return false;

    const isActive = subscription.status === 'active' && subscription.endDate > new Date();
    
    if (tier) {
      return isActive && subscription.tier === tier;
    }
    
    return isActive;
  }

  // ==================== PURCHASE OPERATIONS ====================

  /**
   * Create purchase record
   */
  async createPurchase(purchase: Omit<Purchase, 'id'>): Promise<string> {
    try {
      const docRef = await this.db.collection('purchases').add({
        ...purchase,
        createdAt: firestore.FieldValue.serverTimestamp(),
      });
      return docRef.id;
    } catch (error) {
      console.error('Error creating purchase:', error);
      throw error;
    }
  }

  /**
   * Update purchase status
   */
  async updatePurchaseStatus(purchaseId: string, status: Purchase['status']): Promise<void> {
    try {
      await this.db.collection('purchases').doc(purchaseId).update({
        status,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      });
    } catch (error) {
      console.error('Error updating purchase status:', error);
      throw error;
    }
  }

  /**
   * Get user purchase history
   */
  async getUserPurchases(userId: string, limit: number = 50): Promise<Purchase[]> {
    try {
      const snapshot = await this.db
        .collection('purchases')
        .where('userId', '==', userId)
        .orderBy('createdAt', 'desc')
        .limit(limit)
        .get();

      return snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        createdAt: doc.data().createdAt?.toDate(),
      })) as Purchase[];
    } catch (error) {
      console.error('Error fetching purchases:', error);
      return [];
    }
  }

  // ==================== REWARD STORE OPERATIONS ====================

  /**
   * Get user reward store data
   */
  async getRewardStore(userId: string): Promise<RewardStore> {
    try {
      const doc = await this.db.collection('rewards').doc(userId).get();
      if (!doc.exists) {
        // Initialize new reward store
        const defaultStore: RewardStore = {
          coins: 0,
          xp: 0,
          streak: 0,
          ownedAddOns: [],
          purchaseHistory: [],
        };
        await this.updateRewardStore(userId, defaultStore);
        return defaultStore;
      }
      return doc.data() as RewardStore;
    } catch (error) {
      console.error('Error fetching reward store:', error);
      throw error;
    }
  }

  /**
   * Update reward store
   */
  async updateRewardStore(userId: string, data: Partial<RewardStore>): Promise<void> {
    try {
      await this.db.collection('rewards').doc(userId).set(data, { merge: true });
    } catch (error) {
      console.error('Error updating reward store:', error);
      throw error;
    }
  }

  /**
   * Add coins to user account
   */
  async addCoins(userId: string, amount: number): Promise<void> {
    try {
      await this.db.collection('rewards').doc(userId).update({
        coins: firestore.FieldValue.increment(amount),
      });
    } catch (error) {
      console.error('Error adding coins:', error);
      throw error;
    }
  }

  /**
   * Spend coins (returns false if insufficient balance)
   */
  async spendCoins(userId: string, amount: number): Promise<boolean> {
    try {
      const rewardStore = await this.getRewardStore(userId);
      if (rewardStore.coins < amount) {
        return false;
      }

      await this.db.collection('rewards').doc(userId).update({
        coins: firestore.FieldValue.increment(-amount),
      });
      return true;
    } catch (error) {
      console.error('Error spending coins:', error);
      return false;
    }
  }

  // ==================== STREAK OPERATIONS ====================

  /**
   * Get user streak data
   */
  async getStreakData(userId: string): Promise<StreakData> {
    try {
      const doc = await this.db.collection('streaks').doc(userId).get();
      if (!doc.exists) {
        const defaultStreak: StreakData = {
          userId,
          currentStreak: 0,
          longestStreak: 0,
          lastCheckIn: new Date(),
          totalXP: 0,
          level: 0,
          coins: 0,
          nextLevelXP: 100,
        };
        await this.updateStreakData(userId, defaultStreak);
        return defaultStreak;
      }
      return {
        ...doc.data(),
        lastCheckIn: doc.data()?.lastCheckIn?.toDate(),
      } as StreakData;
    } catch (error) {
      console.error('Error fetching streak data:', error);
      throw error;
    }
  }

  /**
   * Update streak data
   */
  async updateStreakData(userId: string, data: Partial<StreakData>): Promise<void> {
    try {
      await this.db.collection('streaks').doc(userId).set({
        ...data,
        updatedAt: firestore.FieldValue.serverTimestamp(),
      }, { merge: true });
    } catch (error) {
      console.error('Error updating streak data:', error);
      throw error;
    }
  }

  // ==================== CONVERSION TRACKING ====================

  /**
   * Log conversion trigger event
   */
  async logConversionTrigger(userId: string, trigger: ConversionTrigger): Promise<void> {
    try {
      await this.db.collection('conversion_triggers').add({
        userId,
        ...trigger,
        timestamp: firestore.FieldValue.serverTimestamp(),
      });
    } catch (error) {
      console.error('Error logging conversion trigger:', error);
    }
  }

  /**
   * Get conversion triggers for user
   */
  async getConversionTriggers(userId: string, limit: number = 20): Promise<ConversionTrigger[]> {
    try {
      const snapshot = await this.db
        .collection('conversion_triggers')
        .where('userId', '==', userId)
        .orderBy('timestamp', 'desc')
        .limit(limit)
        .get();

      return snapshot.docs.map(doc => ({
        ...doc.data(),
        timestamp: doc.data().timestamp?.toDate(),
      })) as ConversionTrigger[];
    } catch (error) {
      console.error('Error fetching conversion triggers:', error);
      return [];
    }
  }

  // ==================== ANALYTICS ====================

  /**
   * Track subscription conversion
   */
  async trackConversion(userId: string, fromTier: SubscriptionTier, toTier: SubscriptionTier): Promise<void> {
    try {
      await this.db.collection('analytics_conversions').add({
        userId,
        fromTier,
        toTier,
        timestamp: firestore.FieldValue.serverTimestamp(),
      });
    } catch (error) {
      console.error('Error tracking conversion:', error);
    }
  }
}

export const firestoreService = FirestoreService.getInstance();
