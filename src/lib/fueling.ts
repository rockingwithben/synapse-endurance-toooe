/**
 * SYNAPSE FUELING LAB v1.0
 * Strategic nutrition intake based on intensity and environment.
 */

export interface FuelingPlan {
  carbsPerHour: number; // grams
  sodiumPerHr: number; // mg
  waterPerHr: number; // ml
  isSaigonOverride: boolean;
}

export function calculateFueling(durationMins: number, intensity: number, tempC: number): FuelingPlan {
  // Base: 60g Carbs, 600mg Sodium for intensity 5
  let carbs = 40 + (intensity * 5);
  let sodium = 400 + (intensity * 40);
  let water = 500 + (intensity * 50);

  const isSaigonOverride = tempC > 32;

  if (isSaigonOverride) {
    // Saigon Heat Override: +40% Electrolytes/Liquid
    sodium *= 1.4;
    water *= 1.5;
    carbs *= 0.9; // Digestion slows in extreme heat
  }

  return {
    carbsPerHour: Math.round(carbs),
    sodiumPerHr: Math.round(sodium),
    waterPerHr: Math.round(water),
    isSaigonOverride
  };
}
