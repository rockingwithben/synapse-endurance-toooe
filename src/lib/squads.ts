/**
 * SYNAPSE SQUAD LOGIC v1.0
 * Real-time global competitive matrix.
 */

export interface SquadMember {
  uid: string;
  displayName: string;
  gritScore: number;
  lastActive: number;
}

export interface Squad {
  id: string;
  name: string;
  members: SquadMember[];
  weeklyDistance: number; // km
  challengeProgress: number; // 0-100
}

/**
 * Grit Score = (Consistency Score * Intensity Average).
 */
export function calculateGritScore(consistency: number, avgIntensity: number): number {
  return Math.round(consistency * avgIntensity * 1.5);
}

export const GLOBAL_LEADERBOARD_MOCK: SquadMember[] = [
  { uid: 's1', displayName: 'NEON_RUNNER', gritScore: 942, lastActive: Date.now() },
  { uid: 's2', displayName: 'VOID_CYCLIST', gritScore: 887, lastActive: Date.now() },
  { uid: 's3', displayName: 'CYBER_ATHLETE', gritScore: 820, lastActive: Date.now() },
];

export const SQUAD_CHALLENGES = [
  { id: 'c1', name: '500KM WEEKLY HIVE', target: 500, reward: 50 },
  { id: 'c2', name: 'SOBER_SQUAD_300', target: 300, reward: 100 }, // collective days
];

/**
 * Simulation of real-time squad sync.
 */
export function syncSquadPerformance(squadId: string) {
    // In production, this would be a Firestore onSnapshot listener
    console.log(`SYNCING_SQUAD: ${squadId}... NODES_ALIGNED.`);
    return {
        activeUsers: 14,
        hiveGrit: 5400,
        distanceProgress: 420.5
    };
}
