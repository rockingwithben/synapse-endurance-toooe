/**
 * SYNAPSE HYPE AI ENGINE
 * Celebrates squad wins with context-aware comments.
 */
import { CoachPersona } from './ai-coach';

export function generateHypeComment(persona: CoachPersona, athleteName: string, achievement: string): string {
  const responses: Record<CoachPersona, string[]> = {
    DRILL_SERGEANT: [
      `ABOUT DAMN TIME, ${athleteName.toUpperCase()}. THE MISSION DOESN'T CARE ABOUT YOUR TIRED LEGS. ${achievement} IS THE MINIMUM BAR.`,
      `SQUAD! LOOK AT THIS DISCIPLINE. ${achievement} IS HOW WE SCALE. DON'T GET COMPLACENT.`,
    ],
    ZEN_MASTER: [
      `I see the flow in your metrics, ${athleteName}. ${achievement} is a beautiful resonance of spirit.`,
      `The breath was steady, the mind was still. Gratitude for your commitment to ${achievement}.`,
    ],
    SCIENTIST: [
      `Metabolic efficiency during ${achievement} was 14% above baseline. Exceptional performance envelope, ${athleteName}.`,
      `The data architecture confirms that ${achievement} was perfectly executed within the anaerobic threshold.`,
    ]
  };

  const pool = responses[persona];
  return pool[Math.floor(Math.random() * pool.length)];
}
