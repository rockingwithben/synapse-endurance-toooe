/**
 * SYNAPSE REWARD ECONOMY v1.0
 * Proof-of-Sober-Work (PoSW) and Marketplace logic.
 */

export interface WalletState {
  address: string;
  tokens: number;
  hasPremiumAccess: boolean;
  history: Transaction[];
}

export interface Transaction {
  id: string;
  amount: number;
  type: 'EARN' | 'SPEND';
  reason: string;
  timestamp: number;
}

/**
 * Calculates Token Earnings based on Proof-of-Sober-Work.
 */
export function calculatePoSWRewards(soberDays: number, sessionsCompleted: number): number {
  let rewards = 0;

  // 1 token for every 7 days sober
  rewards += Math.floor(soberDays / 7) * 1.0;

  // 5 tokens for every Ironman-distance session
  rewards += Math.floor(sessionsCompleted / 1) * 5.0;

  return rewards;
}

/**
 * MARKETPLACE LOGIC
 */
export const MARKETPLACE_ITEMS = [
  { id: 'PRO_COACH', name: 'Neural-Sync Pro Insights', cost: 10, description: 'Deep HRV-correlative analysis.' },
  { id: 'DRIP_SKIN', name: 'Nexus Neon HUD Skin', cost: 5, description: 'Exclusive visual theme.' },
  { id: 'AB_ENGINE', name: 'VisionLab Physique Analysis', cost: 15, description: 'AI Body Fat & Visual Readiness.' },
];

export function canAfford(wallet: WalletState, itemId: string): boolean {
  const item = MARKETPLACE_ITEMS.find(i => i.id === itemId);
  return item ? wallet.tokens >= item.cost : false;
}

export function processPurchase(wallet: WalletState, itemId: string): WalletState {
  const item = MARKETPLACE_ITEMS.find(i => i.id === itemId);
  if (!item || !canAfford(wallet, itemId)) return wallet;

  return {
    ...wallet,
    tokens: wallet.tokens - item.cost,
    history: [
      ...wallet.history,
      {
        id: Math.random().toString(36).substr(2, 9),
        amount: item.cost,
        type: 'SPEND',
        reason: `PURCHASED_${item.id}`,
        timestamp: Date.now()
      }
    ]
  };
}

/**
 * RECRUITMENT ENGINE
 * Unlocks Black Ops tier after 3 successful referrals.
 */
export function checkReferralUnlock(referralCount: number): boolean {
  return referralCount >= 3;
}
