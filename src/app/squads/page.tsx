"use client";

import { motion } from 'motion/react';
import { Users, Trophy, Zap, Globe, Share2 } from 'lucide-react';
import { useSynapse } from '@/src/hooks/useSynapse';
import { GLOBAL_LEADERBOARD_MOCK, SQUAD_CHALLENGES } from '@/src/lib/squads';

function formatLastActive(ts: string | number | undefined): string {
  if (!ts) return '--:--';
  const d = new Date(ts);
  return isNaN(d.getTime()) ? '--:--' : d.toLocaleTimeString();
}

export default function SquadsPage() {
  const { mission } = useSynapse();
  const missionColor = mission?.color || '#A855F7';

  return (
    <div className="relative min-h-screen p-6 md:p-10 flex flex-col z-10 selection:bg-neon-green selection:text-deep-black overflow-hidden bg-deep-black">
      {/* Background Pulse */}
      <motion.div 
        animate={{ opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ background: `radial-gradient(circle at 50% 50%, ${missionColor}22 0%, transparent 70%)` }}
      />

      <header className="relative z-10 flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase flex items-center gap-4">
            <span className="synapse-purple-text">SQUAD_NEXUS</span>
            <span className="text-white/20 text-xs technical-mono tracking-[0.4em] hidden sm:inline self-end mb-2">GLOBAL_COMPETITION</span>
          </h1>
          <div className="flex gap-4 mt-2">
            <span className="text-[10px] technical-mono neon-green-text font-bold uppercase tracking-widest">REAL_TIME_SYNC: ACTIVE</span>
          </div>
        </div>
        <button type="button" className="glass px-6 py-3 technical-mono text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-white/5">
          <Share2 size={14} /> SHARE_GLOBAL_RANK
        </button>
      </header>

      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow">
        
        {/* Left: Leaderboard */}
        <div className="col-span-1 lg:col-span-8 flex flex-col gap-6">
          <div className="glass p-8 hud-border">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-black technical-mono uppercase tracking-[0.3em] flex items-center gap-3">
                <Globe size={18} className="synapse-purple-text" /> Global_Grit_Matrix
              </h3>
              <p className="text-[10px] technical-mono opacity-30 uppercase font-bold tracking-widest">Sorted_by: CONSISTENCY_SCORE</p>
            </div>

            <div className="space-y-4">
              {GLOBAL_LEADERBOARD_MOCK.map((member, index) => (
                <motion.div 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  key={member.uid} 
                  className={`p-6 glass border flex items-center justify-between group transition-all ${
                    index === 0
                      ? 'border-neon-green/20 bg-neon-green/5 hover:border-neon-green/30'
                      : 'border-white/5 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center gap-6">
                    <span className="text-2xl font-black technical-mono opacity-20 w-8">{index + 1}</span>
                    <div>
                      <p className="text-sm font-black technical-mono uppercase tracking-widest group-hover:text-neon-green transition-colors">{member.displayName}</p>
                      <p className="text-[9px] technical-mono opacity-40 uppercase mt-0.5">Last_Sync: {formatLastActive(member.lastActive)}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-black technical-mono group-hover:neon-green-text transition-colors">{member.gritScore}</p>
                    <p className="text-[9px] technical-mono opacity-40 uppercase font-bold tracking-widest">GRIT_UNITS</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Challenges */}
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-6">
          <div className="glass p-8 hud-border bg-gradient-to-br from-synapse-purple/5 to-transparent">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-sm font-black technical-mono uppercase tracking-[0.3em]">HIVE_CHALLENGES</h3>
              <Zap size={18} className="synapse-purple-text animate-pulse" />
            </div>

            <div className="space-y-6">
              {SQUAD_CHALLENGES.map(challenge => (
                <div key={challenge.id} className="p-5 glass border border-white/5 space-y-4">
                  <div className="flex justify-between items-start">
                    <h4 className="text-xs font-black technical-mono uppercase tracking-widest leading-relaxed max-w-[70%]">{challenge.name}</h4>
                    <span className="text-[10px] technical-mono synapse-purple-text font-black">+{challenge.reward} STK</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-[9px] technical-mono uppercase font-bold opacity-40">
                      <span>Progression</span>
                      <span>420 / 500 KM</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '84%' }}
                        className="h-full bg-synapse-purple" 
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass p-6 hud-border text-center">
             <Trophy size={32} className="mx-auto mb-4 opacity-20" />
             <p className="text-[10px] technical-mono opacity-40 uppercase tracking-widest mb-4 leading-relaxed">
               Winning squads receive exclusive <br /> PRO-TIER neural HUD skins.
             </p>
             <button type="button" className="w-full py-4 bg-white/5 border border-white/10 technical-mono text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
               CREATE_NEW_SQUAD
             </button>
          </div>
        </div>
      </main>

      <footer className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] technical-mono opacity-20 gap-4 uppercase">
        <p className="tracking-widest flex items-center gap-2">
          <Users size={12} /> COLLECTIVE_HIVE: 14,290 ATHLETES
        </p>
        <p className="tracking-[0.4em]">SYNAPSE GLOBAL NEXUS // COMPETITIVE_MATRIX</p>
      </footer>
    </div>
  );
}