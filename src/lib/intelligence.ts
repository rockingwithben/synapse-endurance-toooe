import { z } from 'zod';

/**
 * Athlete Data Schema for future-proofing with Firebase/Databases.
 */
export const AthleteDataSchema = z.object({
  currentWeight: z.number().min(30).max(250),
  targetWeight: z.number().min(30).max(250),
  soberDays: z.number().min(0),
  acuteLoad: z.number().min(0).describe('ATL: Short-term fatigue (7-day avg)'),
  chronicLoad: z.number().min(0).describe('CTL: Long-term fitness (42-day avg)'),
});

export type AthleteData = z.infer<typeof AthleteDataSchema>;

import { TechLang, translations } from './i18n';

/**
 * Calculates the Redline Readiness Score (0-100)
 */
export function calculateRedlineScore(
  data: AthleteData, 
  cognitiveFogPenalty: number = 0, 
  focusBonus: number = 0,
  currentHR: number = 60
): number {
  // 1. Fatigue Logic (TSB inspired)
  const fatigueRatio = data.acuteLoad / (data.chronicLoad || 1);
  let baseScore = 100 * (1 - (fatigueRatio - 1) / 1.5); 
  
  // 2. Sobriety Multiplier
  const sobrietyBonusCount = Math.floor(data.soberDays / 7);
  const sobrietyBonus = baseScore * (sobrietyBonusCount * 0.05);
  
  // 3. Gravity Tax (Ab Logic)
  const weightDiff = Math.max(0, data.currentWeight - data.targetWeight);
  const gravityTax = weightDiff * 2.5; 
  
  // 4. Circadian Integration
  const penaltyAmount = baseScore * cognitiveFogPenalty;

  // 5. Autonomic Stress (Heart Rate)
  // Resting HR above 80 indicates high stress/overtraining
  const hrStressPenalty = Math.max(0, currentHR - 80) * 0.4;
  
  // Final composite
  let finalScore = baseScore + sobrietyBonus - gravityTax - penaltyAmount + focusBonus - hrStressPenalty;
  
  return Math.min(Math.max(Math.round(finalScore), 0), 100);
}

/**
 * Mission Generator: Produces a status and protocol based on the score and language.
 */
export function generateMission(score: number, temperature: number = 25, lang: TechLang = 'EN'): { status: string; protocol: string; color: string } {
  const t = translations[lang];
  let result = { status: '', protocol: '', color: '' };
  
  if (score < 30) {
    result = {
      status: t.statuses.CRITICAL,
      protocol: t.protocols.CRITICAL,
      color: '#FF0000', 
    };
  } else if (score < 60) {
    result = {
      status: t.statuses.CAUTION,
      protocol: t.protocols.CAUTION,
      color: '#FFA500', 
    };
  } else if (score < 80) {
    result = {
      status: t.statuses.READY,
      protocol: t.protocols.READY,
      color: '#00FF41', 
    };
  } else {
    result = {
      status: t.statuses.OPTIMAL,
      protocol: t.protocols.OPTIMAL,
      color: '#7000FF', 
    };
  }

  // Saigon Heat Integration
  if (temperature > 32) {
    result.protocol += ` // ${t.heat_warning}`;
  }

  return result;
}

/**
 * Fatigue Decay Simulation (Math Function)
 * CTL and ATL decay exponentially over time.
 * Standard constants: 7 days for ATL, 42 days for CTL.
 */
export function simulateDecay(data: AthleteData, daysPassed: number): AthleteData {
  const atlDecay = Math.exp(-daysPassed / 7);
  const ctlDecay = Math.exp(-daysPassed / 42);
  
  return {
    ...data,
    acuteLoad: data.acuteLoad * atlDecay,
    chronicLoad: data.chronicLoad * ctlDecay,
  };
}
