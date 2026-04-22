"use client";

import { motion } from 'motion/react';
import { Share2, Instagram, Twitter, Globe, Zap } from 'lucide-react';
import { generateMilestone, getViralSharableData } from '@/src/lib/viral-gen';

interface ShareableMomentProps {
  redlineScore: number;
  soberStreak: number;
  status: string;
  missionColor: string;
}

export default function ShareableMoment({ redlineScore, soberStreak, status, missionColor }: ShareableMomentProps) {
  const soberMilestone = generateMilestone('SOBER_STREAK', soberStreak);
  const peakMilestone = generateMilestone('REDLINE_PEAK', redlineScore);
  const shareData = getViralSharableData(soberMilestone);

  const handleGlobalShare = () => {
    console.log("POSTING_TO_GLOBAL_FEED...", shareData.shareText);
    alert("SYCHRONIZING_WITH_GLOBAL_FEED... ASSET_POSTED.");
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[9/16] w-full max-w-[300px] mx-auto overflow-hidden rounded-2xl border-4 border-white/10 bg-deep-black shadow-2xl group">
        {/* Animated Background */}
        <div className="absolute inset-0 scanline opacity-20" />
        <div 
          className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/80"
          style={{ background: `linear-gradient(to bottom, transparent, ${missionColor}11, black)` }}
        />
        
        {/* HUD Elements */}
        <div className="relative h-full p-6 flex flex-col justify-between z-10">
          <div className="space-y-1">
            <p className="text-[10px] technical-mono opacity-50 tracking-[0.3em]">{soberMilestone.tagline}</p>
            <h4 className="text-2xl font-black italic tracking-tighter uppercase whitespace-nowrap">
              {soberMilestone.type.replace('_', ' ')}
            </h4>
          </div>

          <div className="flex-grow flex flex-col justify-center items-center gap-8">
            <div className="text-center">
              <p className="text-[10px] technical-mono opacity-40 uppercase tracking-widest mb-2 font-bold">{peakMilestone.title}</p>
              <motion.h2 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-8xl font-black technical-mono tracking-tighter"
                style={{ color: missionColor, textShadow: `0 0 30px ${missionColor}` }}
              >
                {redlineScore}%
              </motion.h2>
              <p className="text-[8px] technical-mono uppercase opacity-40 font-black mt-2">Neural_Readiness_Confirmed</p>
            </div>

            <div className="w-full h-px bg-white/10" />

            <div className="text-center">
              <p className="text-[10px] technical-mono opacity-40 uppercase tracking-widest mb-1 font-bold">LIFETIME_DISCIPLINE</p>
              <h3 className="text-5xl font-black technical-mono tracking-tighter text-white">
                {soberStreak} <span className="text-xs opacity-40">DAYS</span>
              </h3>
              <p className="text-[8px] technical-mono uppercase font-black mt-1" style={{ color: soberMilestone.color }}>{soberMilestone.subValue}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="py-2 px-4 border-2 border-white/20 bg-white/5 rounded text-center">
              <p className="text-[10px] technical-mono opacity-60 uppercase mb-1">Authorization Node</p>
              <p className="text-xs font-black technical-mono tracking-widest uppercase italic" style={{ color: missionColor }}>
                {status}: ACTIVE
              </p>
            </div>
            
            <div className="flex justify-between items-end">
              <div className="text-[8px] technical-mono opacity-30 text-left">
                SYNAPSE_NEXUS<br />
                GEN_ID: {soberMilestone.id}
              </div>
              <div className="p-2 bg-white text-black rounded font-black text-[8px] technical-mono uppercase tracking-tighter">
                Synapse.AI
              </div>
            </div>
          </div>
        </div>

        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4 z-20">
          <button className="p-3 bg-neon-green text-deep-black rounded-full hover:scale-110 transition-transform shadow-lg">
            <Instagram size={20} />
          </button>
          <button className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform shadow-lg">
            <Globe size={20} />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2">
        <button onClick={handleGlobalShare} className="glass py-4 flex items-center justify-center gap-2 technical-mono text-[9px] font-black uppercase tracking-[0.2em] transition-all hover:bg-neon-green hover:text-black border-neon-green/30">
          <Zap size={14} className="text-neon-green" /> GLOBAL_FEED
        </button>
        <button className="glass py-4 flex items-center justify-center gap-2 technical-mono text-[9px] font-black uppercase tracking-[0.2em] transition-all hover:bg-white/5">
          <Globe size={14} /> DOWNLOAD_HUD
        </button>
      </div>
    </div>
  );
}
