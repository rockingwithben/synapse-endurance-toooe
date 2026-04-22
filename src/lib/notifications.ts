/**
 * SYNAPSE NOTIFICATION PROTOCOL
 * Simulated push engine for tactical briefings and sunlight interlocking.
 */

export interface SynapseNotification {
  id: string;
  type: 'BRIEFING' | 'ALERT' | 'ACHIEVEMENT';
  title: string;
  body: string;
  timestamp: number;
}

export function generateWakeUpBriefing(workoutTime: string): SynapseNotification {
  const [hours, minutes] = workoutTime.split(':').map(Number);
  const briefingDate = new Date();
  briefingDate.setHours(hours);
  briefingDate.setMinutes(minutes - 30); // 30 mins before

  return {
    id: `notif-${Date.now()}`,
    type: 'BRIEFING',
    title: 'WAKE_UP_COMMANDER',
    body: `Mission briefing scheduled for ${workoutTime}. Current Neural readiness is calibrating.`,
    timestamp: briefingDate.getTime()
  };
}

/**
 * SUNLIGHT PROTOCOL INTERLOCK
 * Unlocks the workout only if the sunlight protocol is completed (if enabled).
 */
export function isWorkoutUnlocked(sunlightLog: boolean, settingEnabled: boolean): boolean {
  if (!settingEnabled) return true;
  return sunlightLog;
}

export const NOTIFICATION_QUEUE: SynapseNotification[] = [
  {
    id: 'n1',
    type: 'ALERT',
    title: 'REDLINE_CRITICAL',
    body: 'Recovery node required. Heart rate variability below threshold.',
    timestamp: Date.now() - 3600000
  },
  {
    id: 'n2',
    type: 'BRIEFING',
    title: 'MISSION_UNLOCKED',
    body: 'Sunlight protocol verified. Afternoon Intervals authorized.',
    timestamp: Date.now() - 7200000
  }
];
