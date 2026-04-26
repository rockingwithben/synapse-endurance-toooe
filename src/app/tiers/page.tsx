"use client";

import { motion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';
import { Shield, Zap, Globe, Cpu, Rocket, Check, Lock, Star, Sparkles } from 'lucide-react';
import { TIER_FEATURES, SubscriptionTier } from '@/src/lib/billing';
import Link from 'next/link';

interface TierDef {
  id: SubscriptionTier;
  name: string;
  price: string;
  icon: LucideIcon;
  color: string;
  tagline: string;
}

const TIERS: TierDef[] = [
  { 
    id: 'BASIC', 
    name: 'CADET', 
    price: '$0', 
    icon: Shield, 
    color: '#94a3b8', 
    tagline: 'Fundamental Discipline.' 
  },
  { 
    id: 'PRO', 
    name: 'SYNP_PRO', 
    price: '$19/mo', 
    icon: Zap, 
    color: '#9d4ede', 
    tagline: 'Advanced Neural Sync.' 
  },
  { 
    id: 'BLACK_OPS', 
    name: 'BLACK_OPS', 
    price: '$49/mo', 
    icon: Rocket, 
    color: '#39FF14', 
    tagline: 'The Elite Autonomous.' 
  }
];

export default function TiersPage() {
  return (
    <div className="relative min-h-screen p-6 md:p-10 flex flex-col z-10 selection:bg-neon-green selection:text-deep-black bg-deep-black overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      
      <header className="relative z-10 flex flex-col items-center text-center mb-20">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center gap-4 mb-4"
        >
          <span className="h-px w-12 bg-neon-green/30" />
          <p className="text-[10px] technical-mono neon-green-text font-black uppercase tracking-[0.5em]">Access_Control_Center</p>
          <span className="h-px w-12 bg-neon-green/30" />
        </motion.div>
        <h1 className="text-6xl md:text-8xl font-black technical-mono italic uppercase tracking-tighter text-white">
          SYSTEM_ACCESS
        </h1>
        <p className="text-xs technical-mono opacity-40 uppercase tracking-[0.3em] mt-4 max-w-md leading-relaxed">
          Select your clearance level. All neural nodes encrypted via Solana Network.
        </p>
      </header>

      <main className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto w-full flex-grow">
        {TIERS.map((tier, idx) => {
          const features = TIER_FEATURES[tier.id] ?? [];
          return (
            <motion.div 
              key={tier.id}
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className={`flex flex-col glass p-8 hud-border relative group transition-all hover:-translate-y-2 ${tier.id === 'BLACK_OPS' ? 'border-neon-green/40 shadow-[0_0_50px_rgba(57,255,20,0.1)] bg-white/[0.02]' : 'hover:bg-white/[0.01]'}`}
            >
              {tier.id === 'BLACK_OPS' && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-neon-green text-black technical-mono text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                  <Star size={12} /> ELITE_ALPHA
                </div>
              )}

              <div className="mb-10">
                 <tier.icon size={32} style={{ color: tier.color }} className="mb-6 opacity-80" />
                 <h3 className="text-3xl font-black technical-mono uppercase italic mb-1">{tier.name}</h3>
                 <p className="text-[10px] technical-mono opacity-40 font-bold uppercase tracking-widest">{tier.tagline}</p>
              </div>

              <div className="mb-10">
                 <span className="text-5xl font-black technical-mono">{tier.price}</span>
                 <span className="text-[10px] technical-mono opacity-40 uppercase ml-2">Clearance_Fee</span>
              </div>

              <div className="flex-grow space-y-4 mb-12">
                 {features.map((feature) => (
                   <div key={feature} className="flex gap-3 items-start group/feat">
                      <div className="mt-1 p-0.5 rounded-full border border-white/20 group-hover/feat:border-neon-green transition-colors">
                        <Check size={10} className="text-neon-green opacity-40 group-hover/feat:opacity-100 transition-opacity" />
                      </div>
                      <span className="text-[11px] technical-mono uppercase font-black opacity-60 group-hover/feat:opacity-100 transition-opacity tracking-wide">{feature.replace(/_/g, ' ')}</span>
                   </div>
                 ))}
                 {tier.id !== 'BLACK_OPS' && (
                   <div className="pt-4 space-y-4 opacity-20">
                      <div className="flex gap-3 items-start">
                         <Lock size={12} className="mt-1" />
                         <span className="text-[10px] technical-mono uppercase font-black italic">Adaptive_Periodization.locked</span>
                      </div>
                   </div>
                 )}
              </div>

              <button type="button" className={`w-full py-5 technical-mono text-sm font-black uppercase tracking-[0.3em] transition-all flex items-center justify-center gap-3 ${tier.id === 'BLACK_OPS' ? 'bg-neon-green text-black hover:shadow-[0_0_30px_rgba(57,255,20,0.4)]' : 'glass hover:bg-white/5'}`}>
                 <Sparkles size={18} /> INITIALIZE_{tier.id === 'BASIC' ? 'CADET' : 'PROTOCOL'}
              </button>
            </motion.div>
          );
        })}
      </main>

      <footer className="relative z-10 mt-20 pt-10 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-8 text-[10px] technical-mono opacity-20 uppercase tracking-[0.4em]">
         <div className="flex items-center gap-4">
            <Cpu size={20} />
            <p>NEURAL_ARCHITECTURE // V8.0</p>
         </div>
         <div className="flex items-center gap-4 justify-center">
            <Globe size={20} />
            <p>GLOBAL_NODES: 42_ACTIVE</p>
         </div>
         <div className="flex items-center justify-end gap-4 text-right">
            <Link href="/dashboard" className="hover:text-neon-green opacity-100 transition-colors uppercase">Return_to_Dashboard</Link>
         </div>
      </footer>
    </div>
  );
}