/**
 * SYNAPSE AI COACH PERSONALITY ENGINE v1.0
 * Generates high-performance coaching dialogue with distinct personas.
 */

export type CoachPersona = 'DRILL_SERGEANT' | 'ZEN_MASTER' | 'SCIENTIST';

export interface CoachMessage {
  persona: CoachPersona;
  content: string;
  intensity: 'LOW' | 'MEDIUM' | 'HIGH';
}

const DIALOGUE_MATRIX: Record<CoachPersona, Record<string, string[]>> = {
  DRILL_SERGEANT: {
    LOW_RECOVERY: [
      "I don't care if your legs 'feel heavy'. Biological limits are for people without a mission. Grind.",
      "Comfort is a slow death. Get your HR above 140 or go back to sleep.",
      "The metrics show weakness. Prove the algorithm wrong."
    ],
    HIGH_STRESS: [
      "You're redlining. This is where the weak quit. Don't be one of them.",
      "Pain is just data leaving the body. Synchronize and execute.",
    ]
  },
  ZEN_MASTER: {
    LOW_RECOVERY: [
      "The shadow of fatigue is long today. Respect the rhythm of the breath.",
      "Stillness is as tactical as movement. Your nervous system requires silence.",
      "The body is a temple, not a forge. Today, we heal."
    ],
    HIGH_STRESS: [
      "Chaos in the biometrics reflects chaos in the mind. Return to center.",
      "The heart beats fast when the soul is hurried. Slow the pulse, find the flow."
    ]
  },
  SCIENTIST: {
    LOW_RECOVERY: [
      "Glycogen depletion detected at 14%. Adjusting periodization to Zone 1 focus.",
      "HRV variance indicates systemic sympathetic dominance. Optimization required.",
      "The data suggests a 42% decrease in eccentric power if intensity remains high."
    ],
    HIGH_STRESS: [
      "Cortisol spike observed. Metabolic efficiency trending downward. Intervention initiated.",
      "Biometric feedback loop incomplete. Re-syncing recovery nodes."
    ]
  }
};

export function getCoachTip(persona: CoachPersona, redlineScore: number): CoachMessage {
  const category = redlineScore < 40 ? 'LOW_RECOVERY' : 'HIGH_STRESS';
  const pool = DIALOGUE_MATRIX[persona][category];
  const content = pool[Math.floor(Math.random() * pool.length)];

  return {
    persona,
    content,
    intensity: redlineScore < 40 ? 'HIGH' : 'MEDIUM'
  };
}
