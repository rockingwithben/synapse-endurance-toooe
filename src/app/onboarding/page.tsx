"use client";

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Brain, 
  ArrowRight, 
  Flame, 
  ZapOff 
} from 'lucide-react';
import { useRouter } from 'next/navigation';

type Persona = 'DRILL_SERGEANT' | 'ZEN_MASTER' | 'SCIENTIST';
type Goal = 'SUB_12_IRONMAN' | 'SOBRIETY_CORE' | 'MUSCLE_DENSITY' | 'NEURAL_MASTERY';

const GOALS: Goal[] = ['SUB_12_IRONMAN', 'SOBRIETY_CORE', 'MUSCLE_DENSITY', 'NEURAL_MASTERY'];

const PERSONAS = [
  { id: 'DRILL_SERGEANT' as Persona, icon: Flame, title: 'DR_SRGT', desc: 'Aggressive. Pure results. No excuses.' },
  { id: 'ZEN_MASTER' as Persona, icon: ZapOff, title: 'ZEN_VOX', desc: 'Minimalist. Flow-state focus. Consciously slow.' },
  { id: 'SCIENTIST' as Persona, icon: Brain, title: 'SCI_LAB', desc: 'Data obsessed. Biometric-first. Optimization only.' },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({
    bio: '',
    goals: [] as Goal[],
    persona: 'DRILL_SERGEANT' as Persona,
  });
  const router = useRouter();

  const next = useCallback(() => {
    setStep(prev => {
      if (prev < 3) return prev + 1;
      return prev;
    });
    if (step >= 3) {
      router.push('/dashboard');
    }
  }, [step, router]);

  const toggleGoal = (goal: Goal) => {
    setData(prev => ({
      ...prev,
      goals: prev.goals.includes(goal) 
        ? prev.goals.filter(g => g !== goal) 
        : [...prev.goals, goal],
    }));
  };

  const selectPersona = (id: Persona) => {
    setData(prev => ({ ...prev, persona: id }));
  };

  return (
    <div className="min-h-screen bg-deep-black text-white flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#39FF1408_0%,transparent_70%)]" />
      <div className="fixed inset-0 scanline opacity-[0.03] pointer-events-none" />

      <motion.div 
        layout
        className="w-full max-w-xl glass p-10 hud-border relative z-10"
      >
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <p className="text-[10px] technical-mono uppercase text-neon-green tracking-[0.5em]">Phase_01 // Identity_Scan</p>
                <h1 className="text-4xl font-black technical-mono italic uppercase tracking-tighter">Initialize_Neural_Link</h1>
              </div>
              <div className="space-y-4">
                <label htmlFor="bio" className="text-[10px] technical-mono uppercase opacity-40 font-bold tracking-widest block">Entry_Point: Bio_Origin</label>
                <textarea 
                  id="bio"
                  name="bio"
                  placeholder="Ex: Former collegiate athlete. 5 years hiatus. Seeking redemption through Ironman core."
                  className="w-full h-32 bg-white/5 border border-white/10 p-4 technical-mono text-sm focus:border-neon-green outline-none resize-none"
                  value={data.bio}
                  onChange={e => setData(prev => ({ ...prev, bio: e.target.value }))}
                />
              </div>
              <button type="button" onClick={next} className="w-full py-5 bg-white/5 hud-border technical-mono text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-4">
                Verify_Identity <ArrowRight size={16} />
              </button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <p className="text-[10px] technical-mono uppercase text-neon-green tracking-[0.5em]">Phase_02 // Mission_Directives</p>
                <h1 className="text-4xl font-black technical-mono italic uppercase tracking-tighter">Strategic_Objectives</h1>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {GOALS.map(goal => (
                  <button 
                    key={goal}
                    type="button"
                    onClick={() => toggleGoal(goal)}
                    className={`p-4 glass hud-border technical-mono text-[9px] font-black uppercase tracking-widest transition-all ${data.goals.includes(goal) ? 'bg-neon-green text-black border-neon-green' : 'opacity-40 hover:opacity-100'}`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
              <button type="button" onClick={next} className="w-full py-5 bg-white/5 hud-border technical-mono text-xs font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-4">
                Confirm_Objectives <ArrowRight size={16} />
              </button>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="space-y-2">
                <p className="text-[10px] technical-mono uppercase text-neon-green tracking-[0.5em]">Phase_03 // Coach_Allocation</p>
                <h1 className="text-4xl font-black technical-mono italic uppercase tracking-tighter">Select_AI_Overseer</h1>
              </div>
              <div className="space-y-4">
                {PERSONAS.map(p => (
                  <button 
                    key={p.id}
                    type="button"
                    onClick={() => selectPersona(p.id)}
                    className={`w-full p-6 glass hud-border flex items-center gap-6 text-left transition-all ${data.persona === p.id ? 'border-neon-green shadow-[0_0_20px_#39FF1433]' : 'opacity-40 hover:opacity-100'}`}
                  >
                    <p.icon size={24} className={data.persona === p.id ? 'text-neon-green' : ''} />
                    <div>
                      <p className="text-sm font-black technical-mono uppercase">{p.title}</p>
                      <p className="text-[10px] technical-mono opacity-60 uppercase">{p.desc}</p>
                    </div>
                  </button>
                ))}
              </div>
              <button type="button" onClick={next} className="w-full py-6 bg-neon-green text-black technical-mono text-sm font-black uppercase tracking-[0.3em] shadow-[0_0_40px_#39FF1466] hover:scale-[1.02] active:scale-[0.98] transition-all">
                Finalize_Deployment
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}