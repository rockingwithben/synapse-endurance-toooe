"use client";

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Zap, ShieldCheck, Globe, ChevronRight, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="relative min-h-screen bg-deep-black text-white selection:bg-neon-green selection:text-deep-black overflow-hidden scrollbar-hide flex flex-col">
      {/* Ambient Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-synapse-purple/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-neon-green/5 blur-[120px]" />
      </div>

      <nav className="relative z-10 px-6 py-8 flex justify-between items-center max-w-7xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <Zap className="synapse-purple-text" size={24} />
          <span className="text-xl font-black italic tracking-tighter">SYNAPSE NEXUS</span>
        </div>
        <div className="flex gap-4">
          <Link href="/dashboard" className="technical-mono text-[10px] font-bold uppercase tracking-widest hover:neon-green-text transition-all py-2 px-4 glass">
            Login_HUD
          </Link>
          <Link href="/dashboard" className="technical-mono text-[10px] font-black uppercase tracking-widest py-2 px-6 bg-synapse-purple text-white hover:bg-synapse-purple/80 transition-all rounded">
            Start_Optimization
          </Link>
        </div>
      </nav>

      <main className="relative z-10 flex-grow flex flex-col items-center justify-center text-center px-6 py-20 max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 glass rounded-full border-white/10 text-[10px] technical-mono uppercase tracking-[0.2em] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse" />
            V6.0 OMNISCIENCE_ENGINE ACTIVE
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black italic tracking-tighter uppercase leading-[0.9]">
            The Last Training <br />
            <span className="synapse-purple-text">Operating System</span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm md:text-lg opacity-50 technical-mono uppercase tracking-widest leading-relaxed">
            Autonomous coaching through Neural-Sync, Circadian alignment, and Proof-of-Sober-Work rewards.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <Link href="/dashboard" className="px-10 py-5 bg-white text-deep-black font-black technical-mono text-xs uppercase tracking-[0.3em] hover:bg-neon-green transition-all rounded shadow-2xl flex items-center gap-3">
              Authorize_Access <ChevronRight size={16} />
            </Link>
            <Link href="/squads" className="px-10 py-5 glass technical-mono text-xs font-black uppercase tracking-[0.2em] hover:bg-white/5 transition-all text-white border-white/20">
              View_Global_Leaderboard
            </Link>
          </div>
        </motion.div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-32 w-full">
          <FeatureCard 
            icon={<TrendingUp className="synapse-purple-text" />}
            title="Adaptive Periodization"
            desc="AI that shifts 16-week Ironman plans based on real-time HRV and Redline Scores."
          />
          <FeatureCard 
            icon={<ShieldCheck size={24} className="neon-green-text" />}
            title="Sober Reward Economy"
            desc="Earn STK tokens for every day sober. Trade for Pro-Tier coaching and exclusive skins."
          />
          <FeatureCard 
            icon={<Globe size={24} className="text-blue-400" />}
            title="Global Hubs"
            desc="Saigon, London, Medellin. One OS for the world's most disciplined athletes."
          />
        </div>
      </main>

      <footer className="relative z-10 py-10 border-t border-white/5 w-full">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center opacity-30 text-[10px] technical-mono uppercase tracking-widest gap-4 text-center md:text-left">
          <p>© 2026 SYNAPSE NEXUS GLOBAL. ALL_NODES_SECURED.</p>
          <div className="flex gap-6">
            <Link href="/profile">Profile</Link>
            <Link href="/economy">Economy</Link>
            <Link href="/squads">Squads</Link>
            <Link href="/recovery">Recovery</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: ReactNode, title: string, desc: string }) {
  return (
    <div className="p-8 glass hud-border text-left group hover:bg-white/[0.02] transition-all">
      <div className="mb-6 p-3 w-fit bg-white/5 rounded-lg border border-white/10 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-sm font-black technical-mono uppercase tracking-widest mb-3">{title}</h3>
      <p className="text-xs opacity-40 technical-mono uppercase leading-relaxed">{desc}</p>
    </div>
  );
}
