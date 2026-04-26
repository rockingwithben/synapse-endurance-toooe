"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardList, Send } from 'lucide-react';

interface WorkoutLogData {
  distance: string;
  duration: string;
  rpe: number;
  mentalState: string;
}

interface WorkoutLoggerProps {
  workoutId: string;
  type: string;
  onComplete: (data: WorkoutLogData) => void;
}

export default function WorkoutLogger({ workoutId, type, onComplete }: WorkoutLoggerProps) {
  const [step, setStep] = useState(1);
  const [log, setLog] = useState({
    distance: '',
    duration: '',
    rpe: 5,
    mentalState: 'FOCUSED',
  });

  const mentalStates = ['FLOW', 'FOCUSED', 'TIRED', 'STRUGGLING', 'ZEN'];

  const handleSubmit = () => {
    console.log("LOGGING_AAR...", { workoutId, ...log });
    onComplete(log);
  };

  return (
    <div className="glass p-8 hud-border selection:bg-neon-green selection:text-deep-black w-full max-w-md mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-sm font-black technical-mono uppercase tracking-[0.3em] flex items-center gap-3">
          <ClipboardList size={18} className="synapse-purple-text" /> AAR_PROTOCOL // {type}
        </h3>
        <div className="flex gap-1">
          {[1, 2, 3].map(i => (
            <div key={i} className={`w-6 h-1 rounded-full ${step >= i ? 'bg-neon-green' : 'bg-white/10'}`} />
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div 
            key="step1"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="space-y-6"
          >
            <div className="space-y-2">
              <label className="text-[10px] technical-mono uppercase opacity-40 font-bold tracking-widest">Actual_Distance</label>
              <input 
                type="text" 
                placeholder="42.2 KM / 2500 M"
                value={log.distance}
                onChange={(e) => setLog({...log, distance: e.target.value})}
                className="w-full bg-white/5 border border-white/10 p-4 rounded technical-mono text-xl focus:border-neon-green outline-none transition-all"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] technical-mono uppercase opacity-40 font-bold tracking-widest">Actual_Duration_MINS</label>
              <input 
                type="number" 
                placeholder="90"
                value={log.duration}
                onChange={(e) => setLog({...log, duration: e.target.value})}
                className="w-full bg-white/5 border border-white/10 p-4 rounded technical-mono text-xl focus:border-neon-green outline-none transition-all"
              />
            </div>
            <button 
              onClick={() => setStep(2)}
              className="w-full py-4 bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-black technical-mono text-xs uppercase tracking-widest"
            >
              CONTINUE_TO_RPE
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div 
            key="step2"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="space-y-8 text-center"
          >
            <div className="space-y-4">
              <label className="text-[10px] technical-mono uppercase opacity-40 font-bold tracking-widest block">Neural_Strain // RPE [1-10]</label>
              <h2 className="text-7xl font-black technical-mono text-neon-green italic">{log.rpe}</h2>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={log.rpe}
                onChange={(e) => setLog({...log, rpe: parseInt(e.target.value)})}
                className="w-full accent-neon-green"
              />
              <div className="flex justify-between text-[10px] technical-mono opacity-40 font-black">
                <span>Z1: RECOVERY</span>
                <span>Z5: REDLINE</span>
              </div>
            </div>
            <button 
              onClick={() => setStep(3)}
              className="w-full py-4 bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-black technical-mono text-xs uppercase tracking-widest"
            >
              CONTINUE_TO_PSYCH
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div 
            key="step3"
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -20, opacity: 0 }}
            className="space-y-6"
          >
            <label className="text-[10px] technical-mono uppercase opacity-40 font-bold tracking-widest block">Cognitive_Alignment</label>
            <div className="grid grid-cols-2 gap-2">
              {mentalStates.map(state => (
                <button
                  key={state}
                  onClick={() => setLog({...log, mentalState: state})}
                  className={`p-4 glass hud-border technical-mono text-[9px] font-black uppercase tracking-widest transition-all ${log.mentalState === state ? 'bg-synapse-purple border-synapse-purple text-white shadow-[0_0_20px_rgba(157,78,221,0.3)]' : 'opacity-50 hover:opacity-100'}`}
                >
                  {state}
                </button>
              ))}
            </div>
            <button 
              onClick={handleSubmit}
              className="w-full py-6 bg-neon-green text-black hover:scale-[1.02] active:scale-[0.98] transition-all font-black technical-mono text-sm uppercase tracking-[0.3em] flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(57,255,20,0.2)]"
            >
              <Send size={18} /> SUBMIT_LOG_OS
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
