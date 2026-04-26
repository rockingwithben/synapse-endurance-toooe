"use client";

import { use, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  Zap, 
  Target, 
  ShieldCheck, 
  Waves, 
  Bike, 
  Footprints,
  Info,
  Brain
} from 'lucide-react';
import Link from 'next/link';
import { useSynapse } from '@/src/hooks/useSynapse';
import { getCoachTip, CoachPersona } from '@/src/lib/ai-coach';
import WorkoutLogger from '@/src/components/WorkoutLogger';

export default function WorkoutBriefingPage({ params }: { params: Promise<{ id: string }> }) {
  const { id: workoutId } = use(params);
  const { trainingPlan, redlineScore, mission } = useSynapse();
  const [showLogger, setShowLogger] = useState(false);
  const [coachPersona, setCoachPersona] = useState<CoachPersona>('DRILL_SERGEANT');
  const [mountedTs, setMountedTs] = useState<string>('');

  // Avoid hydration mismatch on timestamp
  useEffect(() => {
    setMountedTs(Date.now().toString());
  }, []);

  const missionColor = mission?.color || '#A855F7';
  const score = redlineScore ?? 0;

  // Safe traversal — trainingPlan or week.workouts may be undefined
  const allWorkouts = (trainingPlan ?? []).flatMap(week => Object.values(week?.workouts ?? {}));
  const workout = allWorkouts.find(w => w?.id === workoutId);

  if (!workout) {
    return (
      <div className="min-h-screen bg-deep-black flex flex-col items-center justify-center p-10 text-center gap-6">
        <h1 className="text-4xl font-black technical-mono text-red-500 uppercase tracking-tighter">ERROR: MISSION_NOT_FOUND</h1>
        <p className="text-[10px] technical-mono opacity-40 uppercase tracking-[0.4em]">The requested node ID does not exist in the current protocol.</p>
        <Link href="/dashboard" className="glass px-8 py-4 technical-mono text-xs font-black uppercase tracking-widest hover:bg-white/5">RETURN_TO_BASE</Link>
      </div>
    );
  }

  const coachAdvice = getCoachTip(coachPersona, score);

  return (
    <div className="relative min-h-screen p-6 md:p-10 flex flex-col z-10 selection:bg-neon-green selection:text-deep-black bg-deep-black overflow-hidden">
      {/* Dynamic Background */}
      <motion.div 
        animate={{ opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ background: `radial-gradient(circle at 50% 50%, ${missionColor}22 0%, transparent 70%)` }}
      />
      
      <div className="fixed inset-0 scanline opacity-[0.05] pointer-events-none z-0" />

      <header className="relative z-10 flex justify-between items-center mb-10">
        <Link href="/dashboard" className="flex items-center gap-2 group">
          <div className="p-2 glass hud-border group-hover:bg-white/5 transition-all">
            <ArrowLeft size={16} />
          </div>
          <span className="text-[10px] technical-mono font-black uppercase tracking-widest opacity-40 group-hover:opacity-100 transition-opacity">Abort_Mission</span>
        </Link>
        <div className="flex items-center gap-4">
          <ShieldCheck size={20} className="neon-green-text" />
          <div className="text-right">
            <p className="text-[8px] technical-mono opacity-40 uppercase font-black">Neural_Auth</p>
            <p className="text-[10px] technical-mono font-black uppercase">Verified_Elite</p>
          </div>
        </div>
      </header>

      <main className="relative z-10 flex-grow grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Profile & Context */}
        <div className="lg:col-span-8 flex flex-col gap-8">
          <section className="glass p-10 hud-border relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              {workout.type === 'SWIM' && <Waves size={120} />}
              {workout.type === 'BIKE' && <Bike size={120} />}
              {workout.type === 'RUN' && <Footprints size={120} />}
            </div>

            <div className="relative z-10">
               <div className="flex items-center gap-4 mb-4">
                  <span className="px-3 py-1 bg-white/10 glass technical-mono text-[9px] font-black uppercase tracking-widest" style={{ color: missionColor }}>
                    {workout.type} Protocol
                  </span>
                  <span className="text-[10px] technical-mono opacity-40 uppercase tracking-widest">TS: {mountedTs || 'SYNCING...'}</span>
               </div>
               <h1 className="text-5xl md:text-7xl font-black technical-mono italic uppercase tracking-tighter mb-4">
                  {workout.description}
               </h1>
               <div className="flex flex-wrap gap-10 mt-10">
                  <div className="space-y-1">
                    <p className="text-[10px] technical-mono opacity-40 uppercase tracking-widest font-bold">Planned_Time</p>
                    <p className="text-3xl font-black technical-mono flex items-baseline gap-2">
                       {workout.duration} <span className="text-xs opacity-40 italic">MINS</span>
                    </p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] technical-mono opacity-40 uppercase tracking-widest font-bold">Strain_Level</p>
                    <p className="text-3xl font-black technical-mono flex items-baseline gap-2" style={{ color: (workout.intensity ?? 0) > 7 ? '#FF0000' : '#39FF14' }}>
                       {workout.intensity}<span className="text-xs opacity-40 italic">/10</span>
                    </p>
                  </div>
                  {workout.metrics?.distance && (
                    <div className="space-y-1">
                      <p className="text-[10px] technical-mono opacity-40 uppercase tracking-widest font-bold">Target_Volume</p>
                      <p className="text-3xl font-black technical-mono flex items-baseline gap-2">
                        {workout.metrics.distance} <span className="text-xs opacity-40 italic">{workout.type === 'SWIM' ? 'METERS' : 'KM'}</span>
                      </p>
                    </div>
                  )}
               </div>
            </div>
          </section>

          {/* Technical Requirements */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
             <div className="glass p-8 hud-border bg-white/[0.01]">
                <h3 className="text-xs font-black technical-mono uppercase tracking-[0.3em] flex items-center gap-3 mb-6">
                  <Target size={16} className="synapse-purple-text" /> Mission_Parameters
                </h3>
                {workout.type === 'SWIM' ? (
                  <div className="space-y-6">
                    <div className="space-y-2">
                       <p className="text-[9px] technical-mono opacity-40 uppercase font-black">Set_Structure</p>
                       <ul className="space-y-1">
                         {workout.metrics?.swimSets?.map((s, i) => (
                           <li key={`swim-${i}`} className="text-xs technical-mono uppercase font-black flex items-center gap-2">
                             <div className="w-1 h-1 bg-neon-green" /> {s}
                           </li>
                         ))}
                       </ul>
                    </div>
                    <div className="flex justify-between items-end border-t border-white/5 pt-4">
                       <span className="text-[9px] technical-mono opacity-40 uppercase font-black">Stroke_Rate</span>
                       <span className="text-xl font-black technical-mono italic">{workout.metrics?.strokeRate ?? '--'}</span>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-6">
                    <div className="space-y-2">
                       <p className="text-[9px] technical-mono opacity-40 uppercase font-black">Tactical_Zones</p>
                       <div className="space-y-3">
                         {workout.metrics?.zones?.map((z, i) => (
                           <div key={`zone-${i}`} className="glass p-3 border-l-2 border-neon-green bg-white/[0.02]">
                             <p className="text-xs font-black technical-mono italic">{z.target}</p>
                             <p className="text-[10px] technical-mono opacity-40 uppercase font-black">{z.details}</p>
                           </div>
                         ))}
                       </div>
                    </div>
                    <div className="flex justify-between items-end border-t border-white/5 pt-4">
                       <span className="text-[9px] technical-mono opacity-40 uppercase font-black">{workout.type === 'BIKE' ? 'WATT_CEILING' : 'PACE_WINDOW'}</span>
                       <span className="text-xl font-black technical-mono italic">{workout.metrics?.power ?? workout.metrics?.pace ?? '--'}</span>
                    </div>
                  </div>
                )}
             </div>

             <div className="glass p-8 hud-border flex flex-col">
                <div className="flex justify-between items-start mb-6">
                   <h3 className="text-xs font-black technical-mono uppercase tracking-[0.3em] flex items-center gap-3">
                     <Brain size={16} className="text-neon-green" /> Commander_Intent
                   </h3>
                   <select 
                     value={coachPersona}
                     onChange={(e) => setCoachPersona(e.target.value as CoachPersona)}
                     className="bg-white/5 border border-white/10 text-[9px] technical-mono font-black uppercase px-2 py-1 outline-none"
                   >
                     <option value="DRILL_SERGEANT">DR_SRGT</option>
                     <option value="SCIENTIST">SCI_LAB</option>
                     <option value="ZEN_MASTER">ZEN_VOX</option>
                   </select>
                </div>
                <div className="flex-grow flex flex-col justify-center">
                   <p className="text-sm font-black technical-mono uppercase italic leading-relaxed text-white/80">
                     &quot;{coachAdvice?.content ?? 'Awaiting neural sync...'}&quot;
                   </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/5 flex gap-2">
                   <Zap size={14} className="text-neon-green" />
                   <p className="text-[8px] technical-mono opacity-40 uppercase font-black tracking-widest">
                     Neuro-Incentive Active: 50 STK Reward on completion
                   </p>
                </div>
             </div>
          </section>
        </div>

        {/* Right Actions */}
        <div className="lg:col-span-4 flex flex-col gap-6">
           <AnimatePresence mode="wait">
             {!showLogger ? (
               <motion.div 
                 key="briefing-actions"
                 initial={{ opacity: 0, scale: 0.95 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.95 }}
                 className="flex flex-col gap-4"
               >
                 <button type="button"
                  onClick={() => setShowLogger(true)}
                  className="w-full py-10 bg-neon-green text-black font-black technical-mono text-lg uppercase tracking-[0.3em] flex flex-col items-center justify-center gap-4 group hover:scale-[1.02] transition-all shadow-[0_0_50px_rgba(57,255,20,0.15)]"
                 >
                    <div className="p-4 bg-black/10 rounded-full group-hover:scale-125 transition-transform">
                      <Zap size={32} />
                    </div>
                    INITIATE_SESSION
                 </button>

                 <div className="glass p-6 hud-border">
                    <h4 className="text-[10px] technical-mono font-black uppercase tracking-widest mb-4 flex items-center gap-2">
                      <Info size={14} className="opacity-40" /> Safety_Protocol
                    </h4>
                    <p className="text-[9px] technical-mono opacity-40 uppercase leading-loose font-bold">
                       Neural Redline is at <span className="text-white">{score}%</span>. Ensure hydration levels are verified before engagement. If heart rate exceeds 180bpm, abort protocol immediately.
                    </p>
                 </div>
               </motion.div>
             ) : (
               <motion.div
                 key="logger-actions"
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -20 }}
               >
                 <WorkoutLogger 
                  workoutId={workout.id} 
                  type={workout.type} 
                  onComplete={() => {
                    alert("AAR_LOGGED. DATA_SYNCED_TO_NEXUS.");
                    setShowLogger(false);
                  }} 
                 />
                 <button type="button"
                  onClick={() => setShowLogger(false)}
                  className="w-full mt-4 py-4 glass technical-mono text-[9px] font-black uppercase tracking-widest opacity-40 hover:opacity-100 transition-all"
                 >
                   EXIT_LOGGER
                 </button>
               </motion.div>
             )}
           </AnimatePresence>
        </div>
      </main>

      <footer className="relative z-10 mt-12 pt-8 border-t border-white/5 flex justify-between items-center text-[10px] technical-mono opacity-20 uppercase tracking-[0.4em]">
        <p>© 2026 SYNAPSE OS-X // FIELD_MANUAL</p>
        <p>ALL_SYSTEMS_GO // REDLINE_VERIFIED</p>
      </footer>
    </div>
  );
}