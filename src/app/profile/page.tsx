"use client";

import { motion } from 'motion/react';
import { Settings, User, Globe, Ruler, Bell, Shield, LogOut, ChevronRight, Scale, Info, CreditCard, ExternalLink } from 'lucide-react';
import { useSynapse } from '@/src/hooks/useSynapse';
import { TechLang } from '@/src/lib/i18n';
import { initStripeSession, initSolanaPayment } from '@/src/lib/billing';

export default function ProfilePage() {
  const { lang, setLang, units, setUnits, athleteData, mission } = useSynapse();

  const cycleLang = () => {
    const sequence: TechLang[] = ['EN', 'VN', 'ES'];
    const next = sequence[(sequence.indexOf(lang) + 1) % sequence.length];
    setLang(next);
  };

  return (
    <div className="relative min-h-screen p-6 md:p-10 flex flex-col z-10 selection:bg-neon-green selection:text-deep-black overflow-hidden bg-deep-black">
      {/* Background Pulse */}
      <motion.div 
        animate={{ opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ background: `radial-gradient(circle at 50% 50%, ${mission?.color}22 0%, transparent 70%)` }}
      />

      <header className="relative z-10 flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase flex items-center gap-4">
            <span className="synapse-purple-text">NEXUS_PROFILE</span>
            <span className="text-white/20 text-xs technical-mono tracking-[0.4em] hidden sm:inline self-end mb-2">SYSTEM_CONFIG</span>
          </h1>
          <div className="flex gap-4 mt-2">
            <span className="text-[10px] technical-mono neon-green-text font-bold uppercase tracking-widest">AUTHENTICATED_USER: ACTIVE</span>
          </div>
        </div>
      </header>

      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow">
        
        {/* Left: Bio Info */}
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-6">
          <div className="glass p-8 hud-border flex flex-col items-center text-center">
            <div className="w-24 h-24 rounded-full glass border border-white/10 p-1 mb-6 relative group overflow-hidden">
               <div className="w-full h-full rounded-full bg-gradient-to-br from-synapse-purple to-neon-green opacity-20" />
               <User className="absolute inset-0 m-auto text-white opacity-40" size={40} />
               <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                 <p className="text-[8px] technical-mono font-black uppercase tracking-widest">CHG_IMG</p>
               </div>
            </div>
            <h3 className="text-xl font-black technical-mono tracking-widest uppercase mb-1">CYBER_ATHLETE_01</h3>
            <p className="text-[10px] technical-mono opacity-30 font-bold uppercase tracking-widest mb-8">UID: 829-X-442-NEXUS</p>
            
            <div className="w-full space-y-4 pt-8 border-t border-white/5">
              <div className="flex justify-between items-center text-[10px] technical-mono uppercase">
                <span className="opacity-40">Status</span>
                <span className="neon-green-text font-bold">VERIFIED_ELITE</span>
              </div>
              <div className="flex justify-between items-center text-[10px] technical-mono uppercase">
                <span className="opacity-40">Member_Since</span>
                <span className="text-white font-bold tracking-widest italic">2024.01.12</span>
              </div>
            </div>
          </div>

          <div className="glass p-6 hud-border text-center">
             <Shield size={24} className="mx-auto mb-4 text-synapse-purple" />
             <p className="text-[10px] technical-mono opacity-40 uppercase tracking-widest mb-4 leading-loose">
               Biometric encryption is AES-512 active. <br /> All nodes localized.
             </p>
             <button type="button" className="w-full py-4 glass border border-red-500/20 text-red-500 hover:bg-red-500/10 technical-mono text-[10px] font-black uppercase tracking-widest transition-all gap-2 flex items-center justify-center">
               <LogOut size={14} /> DEAUTHORIZE_OS
             </button>
          </div>

          {/* Subscription Protocol */}
          <div className="glass p-8 hud-border bg-gradient-to-br from-red-500/5 to-transparent border-red-500/20">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-[10px] technical-mono opacity-50 uppercase tracking-[0.3em]">Billing_Node</h3>
                <CreditCard size={16} className="text-red-500" />
             </div>
             <p className="text-2xl font-black technical-mono tracking-[0.2em] mb-2 uppercase italic text-red-500">Black_Ops_Tier</p>
             <p className="text-[10px] technical-mono opacity-40 uppercase tracking-widest mb-8">Status: SUBSCRIPTION_ACTIVE</p>
             
             <div className="space-y-4">
                <button type="button" onClick={() => initStripeSession('BLACK_OPS')} className="w-full py-3 glass flex items-center justify-between px-4 technical-mono text-[9px] font-black uppercase tracking-widest hover:bg-white/5 transition-all">
                  Manage_Stripe <ExternalLink size={12} />
                </button>
                <button type="button" onClick={() => initSolanaPayment('BLACK_OPS')} className="w-full py-3 glass flex items-center justify-between px-4 technical-mono text-[9px] font-black uppercase tracking-widest hover:bg-white/5 transition-all">
                  Solana_Renew <ExternalLink size={12} />
                </button>
             </div>
          </div>
        </div>

        {/* Right: Settings Grid */}
        <div className="col-span-1 lg:col-span-8 flex flex-col gap-6">
          <div className="glass p-8 hud-border">
             <h3 className="text-sm font-black technical-mono uppercase tracking-[0.3em] flex items-center gap-3 mb-10">
               <Settings size={18} className="synapse-purple-text" /> Core_Configurations
             </h3>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
               <button type="button" onClick={cycleLang} className="p-8 glass hud-border group hover:bg-white/[0.02] flex flex-col text-left transition-all">
                  <div className="flex justify-between items-center mb-6">
                    <Globe size={24} className="opacity-20 group-hover:synapse-purple-text transition-colors" />
                    <span className="text-[10px] technical-mono font-black synapse-purple-text uppercase tracking-widest">Global_Sync</span>
                  </div>
                  <h4 className="text-xs font-black technical-mono uppercase tracking-widest mb-2">Localization_Protocol</h4>
                  <p className="text-3xl font-black technical-mono mt-auto uppercase italic">{lang}</p>
               </button>

               <button type="button" onClick={() => setUnits(u => u === 'metric' ? 'imperial' : 'metric')} className="p-8 glass hud-border group hover:bg-white/[0.02] flex flex-col text-left transition-all">
                  <div className="flex justify-between items-center mb-6">
                    <Ruler size={24} className="opacity-20 group-hover:neon-green-text transition-colors" />
                    <span className="text-[10px] technical-mono font-black neon-green-text uppercase tracking-widest">Dimension_Matrix</span>
                  </div>
                  <h4 className="text-xs font-black technical-mono uppercase tracking-widest mb-2">Calculation_Units</h4>
                  <p className="text-3xl font-black technical-mono mt-auto uppercase italic">{units}</p>
               </button>

               <div className="p-8 glass hud-border border-dashed border-white/5 opacity-50 cursor-not-allowed">
                  <div className="flex justify-between items-center mb-6">
                    <Bell size={24} className="opacity-20" />
                    <span className="text-[10px] technical-mono font-black uppercase tracking-widest">Neural_Ping</span>
                  </div>
                  <h4 className="text-xs font-black technical-mono uppercase tracking-widest mb-2">Notification_Triggers</h4>
                  <p className="text-xs opacity-40 technical-mono uppercase tracking-widest mt-auto italic">Feature_Locked_Pro</p>
               </div>

               <div className="p-8 glass hud-border border-white/5 bg-white/[0.01]">
                  <div className="flex justify-between items-center mb-6">
                    <Scale size={24} className="opacity-20" />
                    <span className="text-[10px] technical-mono font-black uppercase tracking-widest">Ab_Logic</span>
                  </div>
                  <h4 className="text-xs font-black technical-mono uppercase tracking-widest mb-2">Physique_Target</h4>
                  <div className="flex justify-between items-end mt-auto">
                    <p className="text-3xl font-black technical-mono italic">{athleteData?.targetWeight}<span className="text-xs ml-1">{units === 'metric' ? 'KG' : 'LB'}</span></p>
                    <ChevronRight size={14} />
                  </div>
               </div>
             </div>
          </div>

          <div className="glass p-6 hud-border flex items-center gap-4 bg-white/[0.02]">
            <div className="p-2 bg-synapse-purple/10 rounded border border-synapse-purple/20">
              <Info className="synapse-purple-text" size={16} />
            </div>
            <p className="text-[9px] technical-mono uppercase opacity-40 leading-relaxed font-bold tracking-widest">
              Synchronization with Garmin Connect and Apple Health requires the <span className="text-white">SYNAPSE_MOBILE_PROXY</span> app available on the Hub.
            </p>
          </div>
        </div>
      </main>

      <footer className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] technical-mono opacity-20 gap-4 uppercase">
        <p className="tracking-widest flex items-center gap-2">
          © 2026 SYNAPSE OS-X GLOBAL // SYSTEM_AUTHORITY
        </p>
        <p className="tracking-[0.4em]">ALL_NODES_LOCALIZED // SAIGON_VCORE</p>
      </footer>
    </div>
  );
}