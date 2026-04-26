"use client";

import { motion } from 'motion/react';
import { 
  Zap, 
  Terminal, 
  TrendingUp, 
  Heart, 
  MessageSquare,
  ShieldCheck 
} from 'lucide-react';

type PulseType = 'MILESTONE' | 'SALUTE' | 'ACHIEVEMENT';

interface PulseEvent {
  id: string;
  type: PulseType;
  user: string;
  squad: string;
  content: string;
  timestamp: string;
}

const EVENTS: PulseEvent[] = [
  { id: '1', type: 'MILESTONE', user: 'OPERATIVE_09', squad: 'NEON_LIONS', content: 'COMPLETED: High_Intensity_Bike // 180M @ 240W', timestamp: '2M_AGO' },
  { id: '2', type: 'ACHIEVEMENT', user: 'PILOT_X', squad: 'BLACK_OPS', content: 'REACHED: 100_DAY_SOBER_PEAK', timestamp: '14M_AGO' },
  { id: '3', type: 'SALUTE', user: 'CMDR_LOGAN', squad: 'NEON_LIONS', content: 'SALUTED: ATHLETE_23 on 42.2KM RUN', timestamp: '55M_AGO' },
];

function getTypeColor(type: PulseType): string {
  switch (type) {
    case 'MILESTONE': return 'text-neon-green';
    case 'ACHIEVEMENT': return 'text-synapse-purple';
    case 'SALUTE': return 'text-cyan-400';
    default: return 'text-white';
  }
}

export default function PulseFeed() {
  return (
    <div className="relative min-h-screen bg-deep-black text-white p-6 md:p-10 flex flex-col font-mono selection:bg-neon-green">
      <div className="absolute inset-0 scanline opacity-5 pointer-events-none" />
      
      <header className="flex justify-between items-center mb-10 relative z-10">
         <div className="space-y-1">
            <h1 className="text-3xl font-black italic tracking-tighter flex items-center gap-4">
               <Terminal size={24} className="text-neon-green" /> SYNAPSE_PULSE_FEED
            </h1>
            <p className="text-[10px] technical-mono opacity-40 uppercase tracking-[0.4em]">Real-time Global Operative Activity // Encrypted_Link</p>
         </div>
         <div className="px-4 py-2 glass hud-border flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <p className="text-[10px] font-black technical-mono uppercase">Nodes_Live: 1,242</p>
         </div>
      </header>

      <main className="flex-grow max-w-4xl mx-auto w-full space-y-4 relative z-10">
         {EVENTS.map((event, idx) => (
           <motion.div 
             key={event.id}
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: idx * 0.1 }}
             className="glass p-6 hud-border bg-white/[0.01] hover:bg-white/[0.03] transition-all group"
           >
              <div className="flex justify-between items-start mb-4">
                 <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                       <Zap size={16} className={getTypeColor(event.type)} />
                    </div>
                    <div>
                       <p className="text-xs font-black uppercase technical-mono flex items-center gap-2">
                          {event.user} <span className="text-[8px] opacity-30 font-normal">in</span> <span className="text-neon-green opacity-60">[{event.squad}]</span>
                       </p>
                       <p className="text-[9px] opacity-40 uppercase tracking-widest">{event.timestamp}</p>
                    </div>
                 </div>
                 <div className="flex gap-2">
                    <button type="button" className="p-2 glass hud-border hover:bg-neon-green/10 transition-all group/salute">
                       <ShieldCheck size={14} className="group-hover/salute:text-neon-green" />
                    </button>
                    <button type="button" className="p-2 glass hud-border hover:bg-white/10 transition-all">
                       <MessageSquare size={14} />
                    </button>
                 </div>
              </div>

              <div className="p-4 bg-black/40 border-l border-white/10 technical-mono">
                 <p className="text-xs tracking-wide leading-relaxed text-white/80">
                    <span className="opacity-40"> &gt; </span> {event.content}
                 </p>
              </div>

              <div className="mt-4 flex gap-6 opacity-0 group-hover:opacity-100 transition-opacity">
                 <div className="flex items-center gap-2 text-[9px] technical-mono opacity-40 uppercase font-black">
                    <TrendingUp size={12} className="text-neon-green" /> Intensity: 9.8 Alpha
                 </div>
                 <div className="flex items-center gap-2 text-[9px] technical-mono opacity-40 uppercase font-black">
                    <Heart size={12} className="text-red-500" /> 142 Salute Nodes
                 </div>
              </div>
           </motion.div>
         ))}
      </main>

      <footer className="mt-10 pt-8 border-t border-white/5 text-[9px] technical-mono opacity-20 text-center uppercase tracking-[0.5em]">
         Autonomous_Social_Protocol // Decoupled_Architecture
      </footer>
    </div>
  );
}