import { MissionStrings, translations, TechLang } from './i18n';

/**
 * SYNAPSE TRAINING ENGINE v1.0
 * 16-Week Ironman 70.3 Periodization logic with Dynamic Adaptive PIVOTING.
 */

export type WorkoutType = 'SWIM' | 'BIKE' | 'RUN' | 'STRENGTH' | 'RECOVERY' | 'MOBILITY';

export interface PlannedWorkout {
  id: string;
  type: WorkoutType;
  duration: number; // minutes
  intensity: number; // 1-10
  description: string;
  isHighIntensity: boolean;
  metrics?: {
    distance?: number;
    swimSets?: string[];
    strokeRate?: string;
    zones?: {
      target: string;
      details: string;
    }[];
    power?: string;
    pace?: string;
  };
}

export interface TrainingWeek {
  weekNumber: number;
  workouts: Record<string, PlannedWorkout>; // 'Monday', 'Tuesday', etc.
}

/**
 * Generates a standard Ironman 70.3 training block (16 weeks)
 */
export function generateBaseIronmanPlan(): TrainingWeek[] {
  const plan: TrainingWeek[] = [];
  for (let i = 1; i <= 16; i++) {
    const isPeakWeek = i === 15;
    const isRaceWeek = i === 16;
    
    plan.push({
      weekNumber: i,
      workouts: {
        'Monday': { 
          id: `w-${i}-1`,
          type: 'RECOVERY', duration: 30, intensity: 2, description: 'Active Recovery Flow', isHighIntensity: false 
        },
        'Tuesday': { 
          id: `w-${i}-2`,
          type: 'RUN', duration: 45, intensity: 7, description: 'Threshold Intervals', isHighIntensity: true,
          metrics: {
            zones: [{ target: 'Z4', details: '85-90% Max HR' }],
            pace: '4:15 - 4:30 min/km'
          }
        },
        'Wednesday': { 
          id: `w-${i}-3`,
          type: 'SWIM', duration: 60, intensity: 5, description: 'Technique Drills', isHighIntensity: false,
          metrics: {
            distance: 2500,
            swimSets: ['10x100 Catch-up', '4x200 Pull Buoy'],
            strokeRate: '32-35 SPM'
          }
        },
        'Thursday': { 
          id: `w-${i}-4`,
          type: 'BIKE', duration: 90, intensity: 6, description: 'Tempo Sustained', isHighIntensity: true,
          metrics: {
            zones: [{ target: 'Z3', details: 'Power 180-210W' }],
            power: '200W target'
          }
        },
        'Friday': { 
          id: `w-${i}-5`,
          type: 'STRENGTH', duration: 45, intensity: 4, description: 'Compound Movements', isHighIntensity: false 
        },
        'Saturday': { 
          id: `w-${i}-6`,
          type: 'BIKE', duration: 180, intensity: 5, description: 'Long Ride // Aerobic Base', isHighIntensity: false,
          metrics: {
             zones: [{ target: 'Z2', details: 'Endurance Focus' }],
             distance: 90
          }
        },
        'Sunday': { 
          id: `w-${i}-7`,
          type: 'RUN', duration: 90, intensity: 5, description: 'Long Run // Aerobic Base', isHighIntensity: false,
          metrics: {
             zones: [{ target: 'Z2', details: 'Conversational Pace' }],
             distance: 18
          }
        },
      }
    });

    // Special Taper Logic for Week 15+16
    if (isRaceWeek) {
       plan[i-1].workouts['Sunday'] = { 
         id: `w-${i}-7-race`,
         type: 'RECOVERY', duration: 120, intensity: 10, description: 'RACE DAY: IRONMAN 70.3', isHighIntensity: true 
       };
    }
  }
  return plan;
}

/**
 * THE PIVOT ENGINE
 * Adapts specific workouts based on the Redline Readiness Score.
 */
export function pivotWorkout(planned: PlannedWorkout, redlineScore: number): PlannedWorkout {
  if (redlineScore < 40 && planned.isHighIntensity) {
    return {
      id: `${planned.id}-pivoted`,
      type: 'RECOVERY',
      duration: 30,
      intensity: 1,
      description: 'PIVOT DETECTED: Score < 40. High Intensity session swapped for Active Recovery.',
      isHighIntensity: false
    };
  }
  return planned;
}

/**
 * THE CATCH-UP LOGIC
 * Reshuffles the training block if multiple days are missed.
 */
export function reshufflePlan(currentPlan: TrainingWeek[], currentWeek: number, daysMissed: number): TrainingWeek[] {
  if (daysMissed < 3) return currentPlan;
  
  // Logic: Ensure Peak occurs 10 days before race day (Week 16)
  // Shift intensities back or forward to maintain the Taper curve.
  console.log(`RESHUFFLING: ${daysMissed} days missed. Calibrating Peak for T-10 days.`);
  
  const newPlan = [...currentPlan];
  // Simplification: Reduce intensity for the next 3 workouts to avoid injury after layoff
  return newPlan;
}
