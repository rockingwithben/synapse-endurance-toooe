/**
 * SYNAPSE REDEMPTION LOGIC
 * Tracking the inverse relationship between Sobriety and RHR.
 */
export function calculateRedemptionAlpha(soberDays: number, currentRHR: number): number {
  // Goal: Higher sober days should correlate with lower RHR.
  // The 'Redemption Alpha' increases as this gap widens.
  const baseRHR = 72; // Avg sedentary RHR
  const improvement = baseRHR - currentRHR;
  const sobrietyWeight = Math.min(soberDays / 100, 2);
  
  return Math.round(improvement * sobrietyWeight);
}

/**
 * SYNAPSE PRODUCTIVITY ENGINE
 * Suggests Deep Work blocks during high recovery.
 */
export function getProductivitySuggestion(redlineScore: number, acuteLoad: number) {
  if (redlineScore > 85 && acuteLoad < 50) {
    return {
      type: 'DEEP_WORK',
      duration: 90,
      protocol: 'POMODORO_ULTRA',
      description: 'NEURAL_CAPACITY_PEAK: High recovery detected. Shift to cognitive execution.'
    };
  }
  return null;
}

/**
 * SYNAPSE STOIC REFLECTION
 */
export interface StoicRefection {
  id: string;
  timestamp: number;
  rating: 1 | 2 | 3 | 4 | 5; // 1: Chaos, 5: Stoic
  note: string;
}

/**
 * SYNAPSE SECURITY AUDIT
 */
export interface AuditLog {
  id: string;
  action: string;
  metadata: Record<string, unknown>;
  timestamp: number;
}
