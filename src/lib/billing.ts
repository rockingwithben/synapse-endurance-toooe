/**
 * SYNAPSE BILLING ARCHITECTURE v1.0
 * Dual-payment logic: Stripe + Solana.
 */

export type SubscriptionTier = 'BASIC' | 'PRO' | 'BLACK_OPS';

export interface BillingProfile {
  tier: SubscriptionTier;
  method: 'STRIPE' | 'SOLANA';
  expiresAt: number;
  isAutoRenew: boolean;
}

export const TIER_FEATURES: Record<SubscriptionTier, string[]> = {
  BASIC: ['Tactical HUD', 'Daily Protocol', 'Recovery Hub'],
  PRO: ['Tactical HUD', 'Daily Protocol', 'Recovery Hub', 'Adaptive Periodization', 'Pro AI Coach'],
  BLACK_OPS: ['EVERYTHING', 'VisionLab Body-Comp', 'Priority Neural Sync', 'Solana Token Multiplier']
};

export const PRICING = {
  STRIPE: {
    PRO: 19.99,
    BLACK_OPS: 49.99
  },
  SOLANA: {
    PRO: 0.5, // SOL
    BLACK_OPS: 1.2 // SOL
  }
};

/**
 * Validates if a specific feature is authorized for the user.
 */
export function isAuthorized(tier: SubscriptionTier, feature: string): boolean {
  if (tier === 'BLACK_OPS') return true;
  return TIER_FEATURES[tier].includes(feature);
}

/**
 * Mock function for Stripe Checkout initialization.
 */
export function initStripeSession(tier: SubscriptionTier) {
    console.log(`INITIALIZING_STRIPE: Tier ${tier}... GATEWAY_OPEN.`);
    return { url: 'https://checkout.stripe.com/mock' };
}

/**
 * Mock function for Solana Transaction.
 */
export function initSolanaPayment(tier: SubscriptionTier) {
    console.log(`INITIALIZING_SOLANA: Tier ${tier}... WALLET_CONNECT_REQUESTED.`);
    return { txId: '5f82k...mock' };
}
