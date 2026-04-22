/**
 * SYNAPSE WEARABLE INGESTION LAYER
 * Resolves conflicts between external platforms and Synapse Grit.
 */

export type WearableSource = 'GARMIN' | 'STRAVA' | 'APPLE_HEALTH';

export interface WearableData {
  source: WearableSource;
  tss: number;
  hrv: number;
  rhr: number;
  sleepScore: number;
  timestamp: number;
}

export function resolveWearableConflict(external: WearableData, internalGrit: number): number {
  // Logic: Synapse Grit is the "Sovereign" metric.
  // If Garmin says fatigue is high but User Grit is sustained, damp external penalty.
  const diff = (external.tss / 10) - internalGrit;
  
  if (diff > 5) {
    console.warn(`[DATA_CONFLICT] External fatigue exceeds internal grit capacity. Resolving...`);
    return internalGrit * 0.8; // Moderate dampening
  }
  
  return (external.tss + (internalGrit * 10)) / 2;
}

export const SOURCE_MAPPINGS: Record<WearableSource, string> = {
  GARMIN: 'com.garmin.connect',
  STRAVA: 'com.strava.api',
  APPLE_HEALTH: 'com.apple.health'
};
