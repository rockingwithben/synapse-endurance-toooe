"use client";

import { motion } from 'motion/react';
import { 
  Wind, 
  Droplets, 
  Thermometer, 
  MapPin, 
  Sparkles,
  Waves
} from 'lucide-react';
import { useSynapse } from '@/src/hooks/useSynapse';

export default function RecoveryHub() {
  const { redlineScore, mission } = useSynapse();
  const score = redlineScore ?? 0;
  const missionColor = mission?.color || '#A855F7';
  
  const recoveryProtocol = score < 40 ? {
    title: "EXTREME RECOVERY MODE",
    recs: ["30min Epsom Salt Bath", "Gentle Yin Yoga", "Saigon Ice Bath (Alpha Health)"],
    stretches: ["Child's Pose (3min)", "Legs up Wall (10min)", "Pigeon Stretch (2min/side)"]
  } : {
    title: "ACTIVE MAINTENANCE",
    recs: ["Foam Roll: Quads & Glutes", "Contrast Shower", "Light Walk"],
    stretches: ["Hip Flexor Lunge", "Dynamic Calve Stretch", "Thoracic Rotation"]
  };

  return (
    <div className="relative min-h-screen p-6 md:p-10 flex flex-col z-10 selection:bg-neon-green selection:text-deep-black overflow-hidden bg-deep-black text-white">
      {/* Background Pulse */}
      <motion.div 
        animate={{ opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ background: `radial-gradient(circle at 50% 50%, ${missionColor}22 0%, transparent 70%)` }}
      />

      <header className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase flex items-center gap-4">
            <span className="synapse-purple-text">RECOVERY_HUB</span>
            <span className="text-white/20 text-xs technical-mono tracking-[0.4em] hidden sm:inline self-end mb-2">NEURAL_RESET_LAB</span>
          </h1>
          <div className="flex gap-4 mt-2">
            <span className="text-[10px] technical-mono neon-green-text font-bold uppercase tracking-widest">SYSTEM_STATUS: {recoveryProtocol.title}</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow">
        {/* Left: Stretches */}
        <div className="col-span-1 lg:col-span-7 flex flex-col gap-6">
          <div className="glass p-8 hud-border bg-gradient-to-br from-white/[0.04] to-transparent h-full">
            <div className="flex items-center gap-3 mb-10">
              <Sparkles className="synapse-purple-text" size={20} />
              <h2 className="text-sm technical-mono uppercase opacity-60 tracking-[0.3em]">Adaptive Neural Reset</h2>
            </div>
            
            <div className="space-y-4">
              {recoveryProtocol.stretches.map((s, i) => (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  key={`${recoveryProtocol.title}-${i}`} 
                  className="p-6 glass border border-white/5 flex justify-between items-center group hover:border-synapse-purple/30 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] technical-mono opacity-20 w-4">0{i+1}</span>
                    <span className="text-sm font-black uppercase tracking-widest group-hover:text-synapse-purple transition-colors">{s}</span>
                  </div>
                  <span className="text-[10px] technical-mono opacity-30 group-hover:opacity-100 tracking-widest font-black">RESET_NODE [RUN]</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Bio-Reset Locations */}
        <div className="col-span-1 lg:col-span-5 flex flex-col gap-6">
          <div className="glass p-8 hud-border border-synapse-purple/20 bg-synapse-purple/5">
            <h2 className="text-sm technical-mono uppercase opacity-60 tracking-widest mb-10 flex items-center gap-3">
              <MapPin size={18} className="synapse-purple-text" /> Global Bio-Reset Nodes
            </h2>
            <div className="space-y-10">
              <LocationItem 
                category="ICE_BATH // CRYOTHERAPY" 
                title="Alpha Health Saigon" 
                desc="District 2 // Biohacking Haven"
                active={score < 40}
              />
              <LocationItem 
                category="STRETCH // MOBILITY" 
                title="The Stretch Clinic" 
                desc="Thao Dien // Fascial Release Specialists"
              />
              <LocationItem 
                category="SAUNA // RECOVERY" 
                title="HIVE Sauna Lab" 
                desc="Saigon Central // Infrared Optimization"
              />
            </div>
          </div>

          <div className="glass p-8 hud-border flex flex-col justify-center items-center text-center">
            <Waves className="opacity-20 mb-4" size={32} />
            <p className="text-[10px] technical-mono opacity-40 uppercase tracking-widest mb-2 font-bold italic">Neural Resilience Index</p>
            <p className="text-5xl font-black technical-mono tracking-tighter" style={{ color: missionColor }}>{(score * 0.82).toFixed(1)}%</p>
          </div>
        </div>
      </main>

      <footer className="relative z-10 py-10 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] technical-mono opacity-20 gap-4 uppercase tracking-[0.4em]">
         <p>SYNAPSE GLOBAL NEXUS // RECOVERY_PROTOCOL_V7</p>
         <div className="flex gap-8">
            <div className="flex items-center gap-2"><Droplets size={12} /> Hydration</div>
            <div className="flex items-center gap-2"><Wind size={12} /> Breathwork</div>
            <div className="flex items-center gap-2"><Thermometer size={12} /> Heat_Shock</div>
         </div>
      </footer>
    </div>
  );
}

function LocationItem({ category, title, desc, active }: { category: string, title: string, desc: string, active?: boolean }) {
  return (
    <div className={`group cursor-pointer border-l-2 pl-6 transition-all ${active ? 'border-synapse-purple' : 'border-white/5 hover:border-white/20'}`}>
      <p className={`text-[9px] technical-mono mb-2 uppercase font-black tracking-widest ${active ? 'synapse-purple-text' : 'opacity-40'}`}>{category}</p>
      <h3 className="text-lg font-black group-hover:synapse-purple-text transition-colors uppercase italic tracking-tighter">{title}</h3>
      <p className="text-[10px] opacity-40 uppercase mt-1 tracking-widest">{desc}</p>
    </div>
  );
}