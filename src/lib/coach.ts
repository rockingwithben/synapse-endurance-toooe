import { MetricEntry, MissionLog } from './schema';

/**
 * SYNAPSE AUTO-COACH v1.0
 * Analyzes historical trends to generate high-level mission statements.
 */

export interface CoachingInsight {
  weeklyMission: string;
  focus: string;
  warnings: string[];
  recommendation: string;
}

export function generateAutoCoachInsight(metrics: MetricEntry[], history: MissionLog[]): CoachingInsight {
  const warnings: string[] = [];
  
  // 1. Data Integrity Check (Missing Sleep)
  const last7DaysSleep = metrics.filter(m => m.type === 'sleep' && m.timestamp > Date.now() - 7 * 24 * 60 * 60 * 1000);
  if (last7DaysSleep.length < 5) {
    warnings.push('CRITICAL_DATA_VOID: SLEEP LOGS INCOMPLETE. RECOVERY CALCULATIONS MAY BE SKEWED.');
  }

  // 2. Training Trend Analysis
  const avgIntensity = history.length > 0 
    ? history.reduce((acc, curr) => acc + curr.workout.intensity, 0) / history.length 
    : 0;

  // 3. Weekly Mission Generation
  let weeklyMission = 'THE FOUNDATION // WEEK 1';
  let focus = 'AEROBIC_STABILITY';
  let recommendation = 'Focus on nasal breathing and heart rate control in Zone 2.';

  if (avgIntensity > 7) {
    weeklyMission = 'THE GRIND // PEAKING';
    focus = 'ANAEROBIC_POWER';
    recommendation = 'Maintain high intensity, prioritize magnesium and deep sleep for recovery.';
  } else if (history.length > 10) {
    weeklyMission = 'THE EVOLUTION // SUSTAINING';
    focus = 'METABOLIC_EFFICIENCY';
    recommendation = 'Transition to technical skill work and mobility maintenance.';
  }

  return {
    weeklyMission: `WEEK ${Math.ceil(history.length / 7) || 1}: ${weeklyMission}`,
    focus: focus,
    warnings: warnings,
    recommendation: recommendation
  };
}
