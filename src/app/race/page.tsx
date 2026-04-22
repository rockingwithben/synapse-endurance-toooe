"use client";

import { motion } from 'motion/react';
import { 
  Zap, 
  Activity, 
  Clock, 
  Timer, 
  Flame, 
  AlertTriangle 
} from 'lucide-react';
import { useSynapse } from '@/src/hooks/useSynapse';

export default function RaceDayHUD() {
  const { heartRate, mission } = useSynapse();

  return (
    <div className="min-h-screen bg-black text-white p-6 flex flex-col items-center justify-center relative overflow-hidden">
      {/* High-Contrast Grid */}
      <div className="fixed inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:100px_100px]" />
      
      <div className="relative z-10 w-full max-w-4xl space-y-20">
        <header className="flex justify-between items-start uppercase technical-mono opacity-40">
          <div className="space-y-1">
             <p className="text-[10px] tracking-[0.5em]">Race_Mode // IM_70.3</p>
             <p className="text-xs font-black">Segment: Run_03</p>
          </div>
          <div className="text-right space-y-1">
             <p className="text-[10px] tracking-[0.5em]">Battery_98%</p>
             <p className="text-xs font-black">GPS_SIGNAL: STRONG</p>
          </div>
        </header>

        <main className="grid grid-cols-1 gap-20">
          {/* MASSIVE PACE VIEW */}
          <div className="text-center">
            <p className="text-xs technical-mono opacity-50 uppercase tracking-[0.5em] mb-4">Current_Pace</p>
            <h1 className="text-[15rem] leading-none font-black technical-mono text-neon-green italic tracking-tighter shadow-霓虹">
              4:12
            </h1>
            <p className="text-2xl technical-mono opacity-40 mt-4 uppercase tracking-[1em]">MIN/KM</p>
          </div>

          <div className="grid grid-cols-2 gap-10">
             <div className="glass p-10 hud-border flex flex-col items-center">
                <p className="text-[10px] technical-mono opacity-50 uppercase tracking-[0.3em] mb-6">Heart_Rate</p>
                <div className="flex items-baseline gap-4">
                   <h2 className="text-8xl font-black technical-mono text-red-500 italic">{heartRate}</h2>
                   <span className="text-xl opacity-30 technical-mono">BPM</span>
                </div>
                <Activity size={32} className="text-red-500 mt-6 animate-pulse" />
             </div>

             <div className="glass p-10 hud-border flex flex-col items-center">
                <p className="text-[10px] technical-mono opacity-50 uppercase tracking-[0.3em] mb-6">Fuel_In_Timer</p>
                <div className="flex items-baseline gap-4">
                   <h2 className="text-8xl font-black technical-mono text-synapse-purple italic">12</h2>
                   <span className="text-xl opacity-30 technical-mono">MIN</span>
                </div>
                <Flame size={32} className="text-synapse-purple mt-6" />
             </div>
          </div>
        </main>

        <footer className="pt-10 flex justify-between items-center">
           <div className="flex gap-10">
              <div className="space-y-1">
                 <p className="text-[8px] technical-mono opacity-40 uppercase">Total_Time</p>
                 <p className="text-xl font-black technical-mono">03:42:15</p>
              </div>
              <div className="space-y-1">
                 <p className="text-[8px] technical-mono opacity-40 uppercase">Distance</p>
                 <p className="text-xl font-black technical-mono text-neon-green">14.2 KM</p>
              </div>
           </div>
           
           <div className="flex items-center gap-4 py-3 px-6 glass rounded-full bg-red-600/10 border-red-500/30">
              <AlertTriangle size={20} className="text-red-500" />
              <p className="text-[10px] technical-mono font-black uppercase text-red-500">Approaching_Redline_Zone</p>
           </div>
        </footer>
      </div>
    </div>
  );
}
