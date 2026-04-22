import { z } from 'zod';

export const CircadianDataSchema = z.object({
  sleepHistory: z.array(z.number()).min(3).describe('Last 3 days of sleep in hours'),
  sunlightExposure: z.boolean(),
  lastExposureTimestamp: z.number().optional(),
});

export type CircadianData = z.infer<typeof CircadianDataSchema>;

/**
 * Calculates the Cognitive Fog penalty based on sleep debt.
 * If sleep < 7 hours for 3 consecutive days, apply -15% penalty.
 */
export function calculateCognitiveFogPenalty(sleepHistory: number[]): number {
  if (sleepHistory.length < 3) return 0;
  const lastThree = sleepHistory.slice(-3);
  const isSleepDeprived = lastThree.every(hours => hours < 7);
  return isSleepDeprived ? 0.15 : 0;
}

/**
 * Sunlight Protocol: If exposure occurs before 8 AM, grant a bonus.
 */
export function calculateSunlightBonus(exposureTime: number): number {
  const date = new Date(exposureTime);
  const hours = date.getHours();
  // If before 8 AM
  return hours < 8 ? 5 : 0;
}
