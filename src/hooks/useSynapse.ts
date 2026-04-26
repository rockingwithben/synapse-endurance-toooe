"use client";

import { useState, useMemo, useCallback } from 'react';
import { AthleteData, calculateRedlineScore, generateMission } from '../lib/intelligence';
import { calculateCognitiveFogPenalty, calculateSunlightBonus } from '../lib/circadian';
import { TechLang } from '../lib/i18n';
import { generateAutoCoachInsight } from '../lib/coach';
import { WalletState, calculatePoSWRewards } from '../lib/economy';
import { generateBaseIronmanPlan, TrainingWeek } from '../lib/training';
import { calculateFueling } from '../lib/fueling';
import { MetricEntry, MissionLog } from '../lib/schema';
import { getProductivitySuggestion } from '../lib/synergy';

/**
 * THE SYNAPSE GOD HOOK v1.0
 * The central oracle managing state, intelligence, and economy.
 */

export function useSynapse() {
  // 1. Language & Units
  const [lang, setLang] = useState<TechLang>('EN');
  const [units, setUnits] = useState<'metric' | 'imperial'>('metric');

  // 2. Core Biometrics
  const [heartRate, setHeartRate] = useState(62);
  const [temperature, setTemperature] = useState(34);
  const [sleepHistory] = useState([6.5, 6.8, 6.2, 7.1, 6.4]);
  const [sunlightActive, setSunlightActive] = useState(false);
  const [focusBonus, setFocusBonus] = useState(0);

  // 3. Athlete Profile
  const [athleteData, setAthleteData] = useState<AthleteData>({
    currentWeight: 84.5,
    targetWeight: 78.0,
    soberDays: 128,
    acuteLoad: 140, 
    chronicLoad: 100, 
  });

  // 3.1 Security & Referrals
  const [auditLogs] = useState<string[]>([]);
  const [referrals, setReferrals] = useState(0);

  // 4. Training & Fueling Engine
  const [trainingPlan] = useState<TrainingWeek[]>(generateBaseIronmanPlan());
  const currentWeek = useMemo(() => Math.ceil(athleteData.acuteLoad / 20) || 1, [athleteData.acuteLoad]);
  
  const currentWorkout = useMemo(() => {
    const workouts = trainingPlan[currentWeek - 1]?.workouts || {};
    const first = Object.values(workouts)[0];
    return first;
  }, [trainingPlan, currentWeek]);

  const fuelingPlan = useMemo(() => {
    if (!currentWorkout) return null;
    return calculateFueling(currentWorkout.duration, currentWorkout.intensity, temperature);
  }, [currentWorkout, temperature]);

  const productivity = useMemo(() => 
    getProductivitySuggestion(calculateRedlineScore(athleteData, 0, focusBonus, heartRate), athleteData.acuteLoad),
    [athleteData, focusBonus, heartRate]
  );

  // 5. Reward Economy
  const [wallet, setWallet] = useState<WalletState>({
    address: 'CaWAs58xqCb9wVoMZR682qYyANDhLQsuQGQqnVi4sPf9',
    tokens: 42,
    hasPremiumAccess: false,
    history: []
  });

  // 6. Derived Intelligence
  const cognitiveFogPenalty = useMemo(() => calculateCognitiveFogPenalty(sleepHistory), [sleepHistory]);
  const redlineScore = useMemo(() => 
    calculateRedlineScore(athleteData, cognitiveFogPenalty, focusBonus, heartRate), 
    [athleteData, cognitiveFogPenalty, focusBonus, heartRate]
  );
  
  const mission = useMemo(() => generateMission(redlineScore, temperature, lang), [redlineScore, temperature, lang]);

  const coachInsight = useMemo(() => {
    const mockMetrics: MetricEntry[] = sleepHistory.map((s, i) => ({
      userId: 'user1',
      timestamp: Date.now() - i * 24 * 60 * 60 * 1000,
      date: new Date(Date.now() - i * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      type: 'sleep' as const,
      value: s
    }));
    const mockHistory: MissionLog[] = Array.from({ length: 5 }).map((_, i) => ({
      userId: 'user1',
      missionId: `m${i}`,
      date: '2024-01-01',
      status: 'READY' as const,
      score: 75,
      workout: { type: 'RIDE', duration: 90, intensity: 8 },
      completed: true,
      timestamp: Date.now() - i * 24 * 60 * 60 * 1000
    }));
    return generateAutoCoachInsight(mockMetrics, mockHistory);
  }, [sleepHistory]);

  // 7. Actions
  const handleSunlight = useCallback(() => {
    const now = new Date();
    const bonus = calculateSunlightBonus(now.getTime());
    if (bonus > 0) {
      setFocusBonus(bonus);
      setSunlightActive(true);
      setTimeout(() => setSunlightActive(false), 5000);
    }
  }, []);

  const syncRewards = useCallback(() => {
    const rewards = calculatePoSWRewards(athleteData.soberDays, 12); // Mock 12 sessions
    setWallet(w => ({ ...w, tokens: w.tokens + rewards }));
  }, [athleteData.soberDays]);

  return {
    // State
    lang, setLang,
    units, setUnits,
    heartRate, setHeartRate,
    temperature, setTemperature,
    athleteData, setAthleteData,
    wallet, setWallet,
    trainingPlan,
    currentWeek,
    fuelingPlan,
    productivity,
    sunlightActive,
    auditLogs,
    referrals,
    setReferrals,
    
    // Derived
    redlineScore,
    mission,
    coachInsight,
    
    // Actions
    handleSunlight,
    syncRewards,
  };
}
