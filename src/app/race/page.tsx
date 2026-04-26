"use client";

import { 
  Activity, 
  Flame, 
  AlertTriangle 
} from 'lucide-react';
import { useSynapse } from '@/src/hooks/useSynapse';

// Static race telemetry — extracted to avoid re-creating on render
const RACE_DATA = {
  mode: 'IM_70.3',
  segment: 'Run_03',
  battery: '98%',
  gps: 'STRONG',
  pace: '4:12',
  paceUnit: 'MIN/KM',
  fuelTimer: 12,
  fuelUnit: 'MIN',
  totalTime: '03:42:15',
  distance: '14.2',
  distanceUnit: 'KM',
  alert: 'Approaching_Redline_Zone',
} as const;

export default function RaceDayHUD() {
  const { heartRate } = useSynapse();
  const hr = heartRate ?? 0;

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col items-center justify-center relative overflow-hidden">
      {/* High-Contrast Grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      <div className="relative z-10 w-full max-w-4xl space-y-20">
        <header className="flex justify-between items-start uppercase technical-mono opacity-40">
          <div className="space-y-1">
             <p className="text-[10px] tracking-[0.5em]">Race_Mode // {RACE_DATA.mode}</p>
             <p className="text-xs font-black">Segment: {RACE_DATA.segment}</p>
          </div>
          <div className="text-right space-y-1">
             <p className="text-[10px] tracking-[0.5em]">Battery_{RACE_DATA.battery}</p>
             <p className="text-xs font-black">GPS_SIGNAL: {RACE_DATA.gps}</p>
          </div>
        </header>

        <main className="grid grid-cols-1 gap-20">
          {/* MASSIVE PACE VIEW */}
          <div className="text-center">
            <p className="text-xs technical-mono opacity-50 uppercase tracking-[0.5em] mb-4">Current_Pace</p>
            <h1
              className="text-[15rem] leading-none font-black technical-mono text-neon-green italic tracking-tighter"
              style={{ textShadow: '0 0 30px rgb(0 255 65 / 0.35)' }}
            >
              {RACE_DATA.pace}
            </h1>
            <p className="text-2xl technical-mono opacity-40 mt-4 uppercase tracking-[1em]">{RACE_DATA.paceUnit}</p>
          </div>

          <div className="grid grid-cols-2 gap-10">
             <div className="glass p-10 hud-border flex flex-col items-center">
                <p className="text-[10px] technical-mono opacity-50 uppercase tracking-[0.3em] mb-6">Heart_Rate</p>
                <div className="flex items-baseline gap-4">
                   <h2 className="text-8xl font-black technical-mono text-red-500 italic">{hr}</h2>
                   <span className="text-xl opacity-30 technical-mono">BPM</span>
                </div>
                <Activity size={32} className="text-red-500 mt-6 animate-pulse" />
             </div>

             <div className="glass p-10 hud-border flex flex-col items-center">
                <p className="text-[10px] technical-mono opacity-50 uppercase tracking-[0.3em] mb-6">Fuel_In_Timer</p>
                <div className="flex items-baseline gap-4">
                   <h2 className="text-8xl font-black technical-mono text-synapse-purple italic">{RACE_DATA.fuelTimer}</h2>
                   <span className="text-xl opacity-30 technical-mono">{RACE_DATA.fuelUnit}</span>
                </div>
                <Flame size={32} className="text-synapse-purple mt-6" />
             </div>
          </div>
        </main>

        <footer className="pt-10 flex justify-between items-center">
           <div className="flex gap-10">
              <div className="space-y-1">
                 <p className="text-[8px] technical-mono opacity-40 uppercase">Total_Time</p>
                 <p className="text-xl font-black technical-mono">{RACE_DATA.totalTime}</p>
              </div>
              <div className="space-y-1">
                 <p className="text-[8px] technical-mono opacity-40 uppercase">Distance</p>
                 <p className="text-xl font-black technical-mono text-neon-green">{RACE_DATA.distance} {RACE_DATA.distanceUnit}</p>
              </div>
           </div>
           
           <div className="flex items-center gap-4 py-3 px-6 glass rounded-full bg-red-600/10 border-red-500/30">
              <AlertTriangle size={20} className="text-red-500" />
              <p className="text-[10px] technical-mono font-black uppercase text-red-500">{RACE_DATA.alert}</p>
           </div>
        </footer>
      </div>
    </div>
  );
}