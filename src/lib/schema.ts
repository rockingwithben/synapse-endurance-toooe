import { z } from 'zod';

/**
 * SYNAPSE GLOBAL NEXUS - SCHEMA v1.0
 * Multi-tenant architecture for worldwide performance scaling.
 */

export const UserProfileSchema = z.object({
  uid: z.string(),
  displayName: z.string(),
  email: z.string().email(),
  photoURL: z.string().url().optional(),
  
  // Localization & Preferences
  preferences: z.object({
    lang: z.enum(['EN', 'VN', 'ES']),
    units: z.enum(['metric', 'imperial']), // metric: kg/c, imperial: lb/f
    timezone: z.string(),
  }),
  
  // Discipline Markers
  soberStartDate: z.string().optional(), // ISO String
  targetWeight: z.number(),
  
  // Subscription status
  isPremium: z.boolean().default(false),
  solanaWallet: z.string().optional(),
  
  createdAt: z.number(),
  lastLoginAt: z.number(),
});

export const MetricEntrySchema = z.object({
  userId: z.string(),
  timestamp: z.number(),
  date: z.string(), // YYYY-MM-DD for indexing
  
  type: z.enum(['weight', 'sleep', 'hrv', 'sunlight', 'heart_rate']),
  value: z.number(),
  
  // Metadata for contextual analysis
  metadata: z.record(z.string(), z.any()).optional(),
});

export const MissionLogSchema = z.object({
  userId: z.string(),
  missionId: z.string(),
  date: z.string(),
  
  status: z.string(), // e.g., 'OPTIMAL', 'CRITICAL'
  score: z.number(),
  
  // Complexity of the mission performed
  workout: z.object({
    type: z.string(),
    duration: z.number(),
    intensity: z.number(),
    notes: z.string().optional(),
  }),
  
  completed: z.boolean().default(false),
  timestamp: z.number(),
});

export type UserProfile = z.infer<typeof UserProfileSchema>;
export type MetricEntry = z.infer<typeof MetricEntrySchema>;
export type MissionLog = z.infer<typeof MissionLogSchema>;

/**
 * Universal Unit Converter Helper
 */
export const localizeValue = (value: number, type: 'weight' | 'temp', units: 'metric' | 'imperial') => {
  if (units === 'metric') return value;
  
  if (type === 'weight') {
    // Kg to Lbs
    return value * 2.20462;
  }
  
  if (type === 'temp') {
    // Celsius to Fahrenheit
    return (value * 9/5) + 32;
  }
  
  return value;
};
