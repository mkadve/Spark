/**
 * Streak & Retention Mechanics Service
 * Manages user streaks, XP, coins, and gamification
 */

export interface StreakData {
  userId: string;
  currentStreak: number;
  longestStreak: number;
  lastCheckIn: Date;
  totalXP: number;
  level: number;
  coins: number;
  nextLevelXP: number;
}

export interface StreakReward {
  coins: number;
  xp: number;
  bonus?: {
    type: 'badge' | 'theme' | 'discount';
    value: any;
  };
}

export class StreakService {
  private static instance: StreakService;

  private constructor() {}

  static getInstance(): StreakService {
    if (!StreakService.instance) {
      StreakService.instance = new StreakService();
    }
    return StreakService.instance;
  }

  /**
   * Calculate level from XP using exponential curve
   */
  calculateLevel(xp: number): number {
    // Level = floor(sqrt(XP / 100))
    return Math.floor(Math.sqrt(xp / 100));
  }

  /**
   * Calculate XP needed for next level
   */
  calculateNextLevelXP(currentLevel: number): number {
    const nextLevel = currentLevel + 1;
    return nextLevel * nextLevel * 100;
  }

  /**
   * Calculate daily streak reward
   */
  calculateStreakReward(streakDay: number, isPremium: boolean = false): StreakReward {
    const baseCoins = 5;
    const baseXP = 10;
    
    // Exponential scaling for longer streaks
    const streakMultiplier = Math.min(1 + (streakDay * 0.1), 3); // Cap at 3x
    const premiumMultiplier = isPremium ? 2 : 1;

    const coins = Math.floor(baseCoins * streakMultiplier * premiumMultiplier);
    const xp = Math.floor(baseXP * streakMultiplier * premiumMultiplier);

    const reward: StreakReward = { coins, xp };

    // Milestone bonuses
    if (streakDay % 7 === 0) {
      reward.bonus = {
        type: 'badge',
        value: `7day_streak_${Math.floor(streakDay / 7)}`,
      };
    } else if (streakDay === 30) {
      reward.bonus = {
        type: 'discount',
        value: { percentage: 40, validDays: 7 }, // 40% off for 7 days
      };
    }

    return reward;
  }

  /**
   * Check if streak is broken (more than 24h since last check-in)
   */
  isStreakBroken(lastCheckIn: Date): boolean {
    const now = new Date();
    const hoursSinceCheckIn = (now.getTime() - lastCheckIn.getTime()) / (1000 * 60 * 60);
    return hoursSinceCheckIn > 24;
  }

  /**
   * Update streak and apply rewards
   */
  async updateStreak(userId: string, currentStreakData: StreakData, isPremium: boolean = false): Promise<StreakData> {
    const now = new Date();
    
    if (this.isStreakBroken(currentStreakData.lastCheckIn)) {
      // Streak broken - reset
      return {
        ...currentStreakData,
        currentStreak: 1,
        lastCheckIn: now,
        coins: currentStreakData.coins + 5,
        totalXP: currentStreakData.totalXP + 10,
      };
    }

    // Continue streak
    const newStreak = currentStreakData.currentStreak + 1;
    const reward = this.calculateStreakReward(newStreak, isPremium);
    const newXP = currentStreakData.totalXP + reward.xp;
    const newLevel = this.calculateLevel(newXP);

    return {
      ...currentStreakData,
      currentStreak: newStreak,
      longestStreak: Math.max(newStreak, currentStreakData.longestStreak),
      lastCheckIn: now,
      totalXP: newXP,
      level: newLevel,
      coins: currentStreakData.coins + reward.coins,
      nextLevelXP: this.calculateNextLevelXP(newLevel),
    };
  }

  /**
   * Generate streak warning message for conversion trigger
   */
  getStreakWarningMessage(streakDay: number, hoursRemaining: number): string {
    if (streakDay >= 7) {
      return `🔥 Your ${streakDay}-day streak is glowing! Don't let it fade in ${hoursRemaining}h.`;
    }
    return `⏰ ${hoursRemaining}h left to keep your ${streakDay}-day streak alive!`;
  }

  /**
   * Calculate coins needed for subscription discount
   */
  calculateCoinDiscount(coins: number, subscriptionPrice: number): number {
    const coinValue = 0.01; // 1 coin = $0.01
    const maxDiscount = subscriptionPrice * 0.3; // Max 30% discount
    return Math.min(coins * coinValue, maxDiscount);
  }

  /**
   * Get retention mechanics configuration
   */
  getRetentionMechanics() {
    return {
      dailyStreak: {
        reward: 'Coins + XP',
        effect: 'Dopamine consistency',
      },
      reflectionBonus: {
        reward: 'AI Insight Card',
        effect: 'Emotional grounding',
      },
      meetupValidation: {
        reward: 'Badge Unlock',
        effect: 'Social reward',
      },
      monthlyWrap: {
        reward: 'Personalized story video',
        effect: 'Nostalgia dopamine',
      },
    };
  }

  /**
   * Generate progress percentage for UI
   */
  calculateProgressPercentage(currentXP: number, currentLevel: number): number {
    const currentLevelXP = currentLevel * currentLevel * 100;
    const nextLevelXP = this.calculateNextLevelXP(currentLevel);
    const xpInLevel = currentXP - currentLevelXP;
    const xpNeeded = nextLevelXP - currentLevelXP;
    return Math.floor((xpInLevel / xpNeeded) * 100);
  }
}

export const streakService = StreakService.getInstance();
