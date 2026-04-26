"use client";

import { useState, useEffect, useMemo, type CSSProperties } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Activity, 
  Sun,
  Lock,
  Navigation,
  Globe,
  Heart,
  Share2,
  ChevronRight,
  TrendingUp,
  Coins,
  Cpu,
  Zap,
  Shield,
  Brain,
  CircleDashed
} from 'lucide-react';
import Link from 'next/link';
import DailyBriefing from '@/src/components/DailyBriefing';
import ShareableMoment from '@/src/components/ShareableMoment';
import VisionLab from '@/src/components/VisionLab';
import { translations } from '@/src/lib/i18n';
import { localizeValue } from '@/src/lib/schema';
import { useSynapse } from '@/src/hooks/useSynapse';
import { MARKETPLACE_ITEMS } from '@/src/lib/economy';

import { getCoachTip, CoachPersona } from '@/src/lib/ai-coach';

export default function Page() {
  const {
    lang, setLang,
    units, setUnits,
    heartRate, setHeartRate,
    temperature,
    athleteData, setAthleteData,
    wallet,
    trainingPlan,
    currentWeek,
    sunlightActive,
    redlineScore,
    mission,
    handleSunlight,
    syncRewards,
  } = useSynapse();

  const [hasPaid, setHasPaid] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showEconomy, setShowEconomy] = useState(false);
  const [coachPersona, setCoachPersona] = useState<CoachPersona>('SCIENTIST');
  const t = translations[lang] || { share_moment: 'Share', neural_sync: 'Neural Sync', ready_score: 'Ready Score', sober_days: 'Sober Days' };

  const personaTip = useMemo(() => getCoachTip(coachPersona, redlineScore), [coachPersona, redlineScore]);

  useEffect(() => {
    const hrTimer = setInterval(() => {
      setHeartRate(prev => {
        const delta = Math.random() > 0.5 ? 1 : -1;
        return Math.min(Math.max(prev + delta, 55), 180);
      });
    }, 2000);
    return () => clearInterval(hrTimer);
  }, [setHeartRate]);

  const glowIntensity = Math.min((athleteData?.soberDays || 0) / 100, 1);
  const glowStyle = {
    filter: `drop-shadow(0 0 ${10 + (glowIntensity * 20)}px ${mission?.color || '#A855F7'}66)`,
    borderColor: `${mission?.color || '#A855F7'}33`,
  };

  const localTemp = localizeValue(temperature, 'temp', units);

  const cycleLang = () => {
    const sequence = ['EN', 'VN', 'ES'] as const;
    const next = sequence[(sequence.indexOf(lang) + 1) % sequence.length];
    setLang(next);
  };

  // Extract to avoid repeated optional chaining
  const nextWorkout = trainingPlan?.[currentWeek - 1]?.workouts?.['Tuesday'];

  return (
    <div className="min-h-screen p-6 md:p-10 flex flex-col relative z-10 selection:bg-neon-green selection:text-white overflow-hidden scrollbar-hide">
      {/* Background Pulse */}
      <motion.div 
        animate={{ opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ background: `radial-gradient(circle at 50% 50%, ${mission?.color || '#A855F7'}22 0%, transparent 70%)` }}
      />

      {/* Header Expansion */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col xl:flex-row justify-between items-start xl:items-end mb-10 gap-6 z-20"
      >
        <div className="relative group">
          <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase flex items-center gap-4">
            <span className="synapse-purple-text" style={{ textShadow: `0 0 ${20 + (glowIntensity * 10)}px ${mission?.color || '#A855F7'}` }}>SYNAPSE</span>
            <span className="text-white/20 text-xs technical-mono tracking-[0.4em] hidden sm:inline self-end mb-2">OMNISCIENCE_OS</span>
          </h1>
          <div className="flex gap-4 mt-2">
            <span className="text-[10px] technical-mono neon-green-text font-bold">LOC: SAIGON_HUB</span>
            <span className="text-[10px] technical-mono opacity-30 font-bold uppercase tracking-widest">VER: 6.0.0_GOD_HOOK</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-4 items-center">
          <button type="button" onClick={() => setShowEconomy(true)} className="glass px-5 py-3 flex items-center gap-2 technical-mono text-[10px] hover:neon-green-text transition-all font-bold group border-synapse-purple/30">
            <Coins size={14} className="text-synapse-purple" /> {wallet?.tokens || 0} <span className="opacity-40">STK</span>
          </button>

          <button type="button" onClick={() => setShowShare(true)} className="glass px-5 py-3 flex items-center gap-2 technical-mono text-[10px] hover:neon-green-text transition-all font-bold group">
            <Share2 size={14} className="group-hover:rotate-12 transition-transform" /> {t.share_moment}
          </button>

          <div className="flex gap-1">
            <button type="button" onClick={cycleLang} className="glass px-4 py-3 technical-mono text-[10px] font-black flex items-center gap-2 hover:bg-white/5 uppercase">
              <Globe size={14} /> {lang}
            </button>
            <button type="button"
              onClick={() => setUnits(u => u === 'metric' ? 'imperial' : 'metric')} 
              className="glass px-4 py-3 technical-mono text-[10px] font-black uppercase tracking-widest hover:bg-white/5"
            >
              {units}
            </button>
          </div>

          <Link href="/recovery" className="glass px-5 py-3 flex items-center gap-2 technical-mono text-[10px] hover:neon-green-text transition-all font-black border-neon-green/20">
            <Heart size={14} /> HUB
          </Link>
        </div>
      </motion.header>

      {/* Main Grid */}
      <main className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow relative z-10">
        
        {/* Left Column: Mission Control & Economy */}
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-6">
          <DailyBriefing status={mission?.status || 'ACTIVE'} protocol={mission?.protocol || 'BASE'} lang={lang} />
          
          {/* AUTO-COACH INSIGHT WIDGET */}
          <div className="glass p-6 hud-border relative overflow-hidden bg-gradient-to-br from-white/[0.03] to-transparent">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-[10px] technical-mono opacity-40 uppercase tracking-[0.2em] mb-1">Autonomous Coach</p>
                <div className="flex gap-1 h-1 w-24 bg-white/5 rounded-full overflow-hidden">
                   <motion.div 
                     animate={{ x: coachPersona === 'DRILL_SERGEANT' ? 0 : coachPersona === 'ZEN_MASTER' ? 32 : 64 }}
                     className="w-8 h-full bg-synapse-purple shadow-[0_0_10px_#A855F7]" 
                   />
                </div>
              </div>
              
              <div className="flex bg-black/40 p-1 rounded border border-white/5 backdrop-blur-md">
                {(['DRILL_SERGEANT', 'ZEN_MASTER', 'SCIENTIST'] as CoachPersona[]).map(p => (
                  <button type="button"
                    key={p} 
                    onClick={() => setCoachPersona(p)}
                    className={`relative px-3 py-1.5 transition-all text-[8px] technical-mono font-black uppercase tracking-widest flex items-center gap-1.5 ${coachPersona === p ? 'text-white' : 'text-white/20 hover:text-white/40'}`}
                  >
                    {coachPersona === p && (
                      <motion.div 
                        layoutId="active-persona-tab"
                        className="absolute inset-0 bg-white/5 rounded border-b border-synapse-purple/50"
                      />
                    )}
                    <span className="relative z-10">{p.split('_')[0]}</span>
                    {p === 'SCIENTIST' && <Brain size={8} className="relative z-10" />}
                    {p === 'DRILL_SERGEANT' && <Zap size={8} className="relative z-10" />}
                    {p === 'ZEN_MASTER' && <CircleDashed size={8} className="relative z-10" />}
                  </button>
                ))}
              </div>
            </div>
            
            <motion.div 
              key={coachPersona}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6 min-h-[60px]"
            >
              <h3 className="text-xl font-black italic tracking-tighter uppercase mission-card-title text-balance">
                &quot;{personaTip?.content || 'Loading insight...'}&quot;
              </h3>
            </motion.div>

            <div className="space-y-4">
              <div className="p-3 bg-white/5 border border-white/10 rounded flex justify-between items-center group">
                <div>
                  <p className="text-[9px] opacity-40 technical-mono uppercase">Strategic Focus</p>
                  <p className="font-black text-xs text-synapse-purple uppercase">{coachPersona.replace('_', ' ')} NODE</p>
                </div>
                <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          </div>

          {/* Reward Economy Dashboard */}
          <div className="glass p-6 hud-border">
             <div className="flex justify-between items-start mb-6">
               <div>
                  <p className="text-[10px] technical-mono opacity-40 uppercase tracking-widest mb-1">Synapse Rewards</p>
                  <h3 className="text-3xl font-black technical-mono">PoSW_ACTIVE</h3>
               </div>
               <Zap size={24} className="text-synapse-purple animate-pulse" />
             </div>
             <div className="grid grid-cols-2 gap-4">
               <button type="button" onClick={syncRewards} className="glass py-3 bg-synapse-purple/10 text-white technical-mono text-[9px] font-black uppercase tracking-widest hover:bg-synapse-purple/20 transition-all">SYNC_EARNINGS</button>
               <button type="button" onClick={() => setShowEconomy(true)} className="glass py-3 text-white technical-mono text-[9px] font-black uppercase tracking-widest hover:bg-white/5 transition-all">MARKETPLACE</button>
             </div>
          </div>
        </div>

        {/* Center: Hero Biometrics */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="col-span-1 lg:col-span-5 flex flex-col gap-6 relative"
        >
          {/* Paywall Layer */}
          <AnimatePresence>
            {!hasPaid && (
              <motion.div 
                key="paywall"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="absolute inset-0 z-40 glass backdrop-blur-xl flex flex-col items-center justify-center p-10 bg-black/70 border-red-500/20"
              >
                <div className="text-center space-y-6">
                  <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ repeat: Infinity, duration: 2 }} className="inline-block p-6 rounded-full bg-red-500/10 border border-red-500/30 text-red-500">
                    <Lock size={40} />
                  </motion.div>
                  <h2 className="text-2xl font-black technical-mono tracking-[0.4em] text-red-500 uppercase">Neural_Lock</h2>
                  <p className="text-xs technical-mono opacity-50 leading-relaxed max-w-xs mx-auto uppercase leading-loose">Biometrics & Neural-Sync Engine Offline. High-security firewall active.</p>
                  <button type="button" onClick={() => setHasPaid(true)} className="px-10 py-4 bg-red-600 text-white technical-mono text-xs font-black uppercase tracking-[0.3em] hover:bg-red-700 transition-all rounded shadow-2xl">Decrypt_Sync</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="glass p-8 md:p-10 flex-grow relative overflow-hidden flex flex-col group transition-all duration-700 bg-gradient-to-t from-white/[0.02] to-transparent" style={glowStyle}>
            <div className="flex items-center justify-between mb-10">
              <h2 className="text-[10px] technical-mono opacity-50 uppercase tracking-[0.3em]">{t.neural_sync}</h2>
              <div className="flex items-center gap-3">
                <p className="text-[9px] technical-mono opacity-40 uppercase font-black uppercase">Adaptive_Mode: ON</p>
                <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
              </div>
            </div>
            
            <div className="mb-12">
              <div className="flex justify-between items-end mb-3">
                <p className="text-xs opacity-50 technical-mono uppercase tracking-[0.2em]">{t.ready_score}</p>
                <CountUp value={redlineScore || 0} suffix="%" className="text-3xl font-black technical-mono" style={{ color: mission?.color || '#A855F7' }} />
              </div>
              <div className="h-4 bg-white/5 rounded-full overflow-hidden border border-white/10">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${redlineScore || 0}%` }}
                  className="h-full relative shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                  style={{ backgroundColor: mission?.color || '#A855F7' }}
                />
              </div>
            </div>

            <div className="flex items-center justify-between mb-10 px-4">
              <div className="space-y-1">
                <p className="text-[10px] opacity-40 uppercase tracking-widest text-red-500 flex items-center gap-2">
                  <Activity size={12} className="animate-pulse" /> Heart_Rate
                </p>
                <div className="flex items-baseline gap-2">
                  <p className="text-6xl font-black text-red-500 tabular-nums">
                    {heartRate}
                  </p>
                  <span className="text-xs technical-mono opacity-30 font-bold uppercase">BPM</span>
                </div>
              </div>
              <div className="text-right space-y-1">
                <p className="text-[10px] opacity-40 uppercase tracking-widest">Neural_Sync_Lag</p>
                <div className="flex items-baseline gap-2 justify-end">
                  <p className="text-4xl font-black text-white">84</p>
                  <span className="text-xs technical-mono opacity-30 font-bold uppercase">MS</span>
                </div>
              </div>
            </div>

            <div className="w-full h-40 border-y border-white/5 flex items-center justify-center relative mb-10 overflow-hidden">
               <div className="absolute inset-x-0 h-px bg-white/20 top-1/2 opacity-20" />
               <svg viewBox="0 0 400 100" className="w-full h-full opacity-60">
                <motion.path 
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  d="M0,50 L40,50 L50,10 L65,90 L80,50 L120,50 L135,20 L155,80 L170,50 L280,50 L295,5 L315,95 L330,50 L400,50" 
                  fill="none" stroke={mission?.color || '#A855F7'} strokeWidth="3" 
                />
              </svg>
            </div>
            
            <div className="grid grid-cols-3 gap-8 mt-auto">
              <MetricItem label="Recovery" value={`${redlineScore || 0}%`} style={{ color: mission?.color || '#A855F7' }} />
              <MetricItem label={t.sober_days} value={(athleteData?.soberDays || 0).toString()} colorClass="synapse-purple-text" />
              <MetricItem label="Train_Week" value={(currentWeek || 1).toString()} colorClass="neon-green-text" />
            </div>
          </div>
        </motion.div>

        {/* Right Column: Vision & Periodization */}
        <div className="col-span-1 lg:col-span-3 flex flex-col gap-6">
          {/* COMPUTER VISION NODE */}
          <VisionLab 
            missionColor={mission?.color || '#A855F7'}
            onAnalyze={(bf, ready) => {
              console.log(`VisionLab Ingested: BF ${bf}%, Ready ${ready}`);
              setAthleteData(d => d ? ({ ...d, chronicLoad: (d.chronicLoad || 0) + 2 }) : d);
            }}
          />

          {/* Periodization Progress */}
          <div className="glass p-8 hud-border bg-gradient-to-br from-white/[0.04] to-transparent relative group" style={glowStyle}>
            <Link href="/tiers" className="absolute top-4 right-4 p-2 glass rounded hover:bg-white/10 transition-all opacity-0 group-hover:opacity-60">
              <Shield size={14} className="neon-green-text" />
            </Link>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xs font-black uppercase opacity-60 tracking-widest">IM_70.3_PHASE</h3>
              <TrendingUp size={18} className="neon-green-text" />
            </div>
            <div className="flex items-baseline gap-2 mb-4">
              <CountUp value={currentWeek} className="text-6xl font-black technical-mono tracking-tighter" style={{ color: mission?.color || '#A855F7' }} />
              <span className="text-xs opacity-40 font-bold uppercase tracking-widest">/ 16</span>
            </div>
            <div className="space-y-4">
               <div>
                  <p className="text-[9px] opacity-40 uppercase technical-mono mb-1">Next Priority Session</p>
                  {nextWorkout ? (
                    <Link href={`/workout/${nextWorkout.id || ''}`} className="text-xs font-bold text-white uppercase italic hover:neon-green-text transition-colors flex items-center gap-2">
                      {nextWorkout.type || 'Training'} : {nextWorkout.duration || 0}M <ChevronRight size={10} />
                    </Link>
                  ) : (
                    <p className="text-xs text-white/40 uppercase italic">No session scheduled</p>
                  )}
               </div>
               <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/10">
                 <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: `${(currentWeek / 16) * 100}%` }}
                   className="h-full"
                   style={{ backgroundColor: mission?.color || '#A855F7' }}
                 />
               </div>
            </div>
          </div>

          {/* Environmental Controls */}
          <div className="glass p-6 hud-border">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-[10px] technical-mono opacity-40 uppercase tracking-widest">Environment_Data</h3>
                <Cpu size={14} className="opacity-40" />
             </div>
             <div className="flex items-center gap-6">
               <div className="flex-grow">
                 <p className="text-[9px] opacity-40 uppercase technical-mono">Air_Temp</p>
                 <p className={`text-xl font-black technical-mono ${temperature > 32 ? 'text-orange-500' : 'text-cyan-400'}`}>
                   {localTemp.toFixed(1)}°{units === 'metric' ? 'C' : 'F'}
                 </p>
               </div>
               <button type="button" onClick={handleSunlight} className={`flex flex-col items-center gap-1 transition-all ${sunlightActive ? 'neon-green-text' : 'hover:neon-green-text opacity-40'}`}>
                 <p className="text-[9px] uppercase technical-mono">Sunlight</p>
                 <Sun size={18} />
               </button>
             </div>
          </div>
        </div>
      </main>

      {/* Share Modal */}
      <AnimatePresence>
        {showShare && (
          <motion.div 
            key="share-modal"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] glass backdrop-blur-2xl bg-black/80 flex items-center justify-center p-6"
          >
            <motion.div key="share-content" initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="relative w-full max-w-sm">
              <button type="button" onClick={() => setShowShare(false)} className="absolute -top-12 right-0 text-white technical-mono text-[10px] font-black hover:neon-green-text transition-all uppercase">Exit_HUD [X]</button>
              <ShareableMoment redlineScore={redlineScore || 0} soberStreak={athleteData?.soberDays || 0} status={mission?.status || 'ACTIVE'} missionColor={mission?.color || '#A855F7'} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Economy/Marketplace Modal */}
      <AnimatePresence>
        {showEconomy && (
          <motion.div 
            key="economy-modal"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] glass backdrop-blur-2xl bg-black/90 flex items-center justify-center p-8 overflow-y-auto"
          >
            <motion.div key="economy-content" initial={{ scale: 0.95, y: 30 }} animate={{ scale: 1, y: 0 }} className="relative w-full max-w-2xl glass p-8 border-synapse-purple/30">
              <button type="button" onClick={() => setShowEconomy(false)} className="absolute -top-12 right-0 text-white technical-mono text-[10px] font-black hover:neon-green-text transition-all uppercase">Close_Nexus_Market [X]</button>
              
              <div className="flex justify-between items-end mb-10 border-b border-white/5 pb-6">
                <div>
                  <h2 className="text-3xl font-black technical-mono italic tracking-tighter uppercase mb-2">Nexus_Marketplace</h2>
                  <p className="text-xs technical-mono opacity-40 uppercase tracking-widest">Trade Simulated Synapse Tokens (STK) for High-Tier coaching</p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] technical-mono opacity-40 uppercase mb-1">Available_Credit</p>
                  <p className="text-4xl font-black technical-mono text-synapse-purple">{wallet?.tokens || 0} <span className="text-xs opacity-40">STK</span></p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {MARKETPLACE_ITEMS.map(item => (
                  <div key={item.id} className="p-6 glass border border-white/10 hover:border-synapse-purple/50 transition-all group">
                    <h4 className="text-sm font-black technical-mono uppercase mb-2 flex justify-between">
                      {item.name}
                      <span className="synapse-purple-text">{item.cost} STK</span>
                    </h4>
                    <p className="text-[10px] opacity-40 leading-relaxed uppercase mb-6">{item.description}</p>
                    <button type="button"
                      className={`w-full py-3 technical-mono text-[10px] font-black uppercase tracking-widest transition-all ${(wallet?.tokens || 0) >= item.cost ? 'bg-synapse-purple text-white hover:bg-synapse-purple/80' : 'bg-white/5 text-white/20 cursor-not-allowed'}`}
                    >
                      {(wallet?.tokens || 0) >= item.cost ? 'AUTHORIZE_TRADE' : 'INSUFFICIENT_CREDIT'}
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <footer className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] technical-mono opacity-20 gap-4">
        <p className="tracking-widest flex items-center gap-2 select-all uppercase">
          <Navigation size={12} /> Root_Wallet: {wallet?.address || '0x0000...0000'}
        </p>
        <p className="tracking-[0.4em] uppercase">Built for Autonomous Performance // AES-512_ENCRYPTED</p>
      </footer>
    </div>
  );
}

function CountUp({ value, suffix = "", className = "", style }: { value: number; suffix?: string; className?: string; style?: CSSProperties }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const end = value;
    const duration = 1200;
    const startTime = performance.now();
    let animationFrameId: number | undefined;

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOutExpo = (x: number) => x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
      const current = Math.floor(easeOutExpo(progress) * end);
      setDisplayValue(current);
      if (progress < 1) {
        animationFrameId = requestAnimationFrame(update);
      }
    };

    animationFrameId = requestAnimationFrame(update);
    return () => {
      if (animationFrameId !== undefined) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [value]);

  return <span className={className} style={style}>{displayValue}{suffix}</span>;
}

function MetricItem({ label, value, colorClass, style }: { label: string; value: string; colorClass?: string; style?: CSSProperties }) {
  return (
    <div className="text-center group cursor-pointer">
      <div className={`text-3xl font-black transition-all group-hover:scale-110 duration-500 ${colorClass || ''}`} style={style}>{value}</div>
      <div className="text-[9px] technical-mono opacity-40 uppercase tracking-widest mt-1 group-hover:opacity-100 transition-opacity whitespace-nowrap">{label}</div>
    </div>
  );
}