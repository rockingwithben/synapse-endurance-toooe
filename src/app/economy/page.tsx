"use client";

import { motion } from 'motion/react';
import { Coins, Zap, ShoppingCart, ShieldCheck, ArrowRight, TrendingUp, History } from 'lucide-react';
import { useSynapse } from '@/src/hooks/useSynapse';
import { MARKETPLACE_ITEMS } from '@/src/lib/economy';

export default function EconomyPage() {
  const { wallet, mission, syncRewards } = useSynapse();

  return (
    <div className="relative min-h-screen p-6 md:p-10 flex flex-col z-10 selection:bg-neon-green selection:text-white overflow-hidden bg-black">
      {/* Background Pulse */}
      <motion.div 
        animate={{ opacity: [0.03, 0.08, 0.03] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ background: `radial-gradient(circle at 50% 50%, ${mission?.color || '#A855F7'}22 0%, transparent 70%)` }}
      />

      <header className="relative z-10 flex justify-between items-end mb-12">
        <div>
          <h1 className="text-4xl font-black italic tracking-tighter uppercase flex items-center gap-4">
            <span className="synapse-purple-text">ECONOMY_CORE</span>
            <span className="text-white/20 text-xs technical-mono tracking-[0.4em] hidden sm:inline self-end mb-2">REWARDS_&_MARKET</span>
          </h1>
          <div className="flex gap-4 mt-2">
            <span className="text-[10px] technical-mono neon-green-text font-bold uppercase tracking-widest">PROOF_OF_SOBER_WORK: ACTIVE</span>
          </div>
        </div>
        <div className="flex gap-4">
          <button type="button" onClick={syncRewards} className="glass px-6 py-3 technical-mono text-[10px] font-black uppercase tracking-widest flex items-center gap-2 hover:bg-white/5 border-synapse-purple/30">
            <Zap size={14} className="text-synapse-purple" /> SYNC_REWARDS
          </button>
        </div>
      </header>

      <main className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow">
        
        {/* Left: Wallet & Earnings */}
        <div className="col-span-1 lg:col-span-4 flex flex-col gap-6">
          <div className="glass p-8 hud-border bg-gradient-to-br from-synapse-purple/10 to-transparent">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[10px] technical-mono opacity-50 uppercase tracking-[0.2em]">Neural_Wallet</h3>
              <Coins size={16} className="text-synapse-purple" />
            </div>
            <p className="text-6xl font-black technical-mono tracking-tighter mb-2">{wallet?.tokens || 0}<span className="text-sm opacity-40 ml-2">STK</span></p>
            <p className="text-[10px] technical-mono opacity-30 font-bold uppercase tracking-widest mb-10">Synced_Assets</p>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center text-[10px] technical-mono uppercase opacity-50 border-b border-white/5 pb-4">
                <span>Wallet_Address</span>
                <span className="truncate max-w-[120px] select-all">{wallet?.address || '0x0000...0000'}</span>
              </div>
              <div className="flex justify-between items-center text-[10px] technical-mono uppercase opacity-50">
                <span>Network</span>
                <span className="neon-green-text font-black">SOLANA_MAINNET</span>
              </div>
            </div>
          </div>

          <div className="glass p-8 hud-border">
            <h3 className="text-[10px] technical-mono opacity-50 uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
              <History size={14} /> Transaction_History
            </h3>
            <div className="space-y-4">
              {(wallet?.history?.length ?? 0) > 0 ? wallet.history.map(tx => (
                <div key={tx.id} className="flex justify-between items-center text-[10px] technical-mono uppercase group transition-all">
                   <div className="opacity-40">
                     <p className="font-bold">{tx.reason}</p>
                     <p className="opacity-50 mt-0.5">{tx.timestamp ? new Date(tx.timestamp).toLocaleDateString() : '--'}</p>
                   </div>
                   <span className={tx.type === 'EARN' ? 'neon-green-text' : 'text-red-500'}>
                     {tx.type === 'EARN' ? '+' : '-'}{tx.amount} STK
                   </span>
                </div>
              )) : (
                <p className="text-[9px] technical-mono opacity-20 italic">No historical nodes detected.</p>
              )}
            </div>
          </div>
        </div>

        {/* Center/Right: Marketplace */}
        <div className="col-span-1 lg:col-span-8 flex flex-col gap-6">
          <div className="glass p-8 hud-border">
             <div className="flex items-center justify-between mb-10">
               <h3 className="text-sm font-black technical-mono uppercase tracking-[0.3em] flex items-center gap-3">
                 <ShoppingCart size={18} className="synapse-purple-text" /> Nexus_Marketplace
               </h3>
               <div className="flex gap-4">
                 <button type="button" className="text-[10px] technical-mono opacity-40 uppercase font-black tracking-widest hover:opacity-100 transition-opacity">ALL_ITEMS</button>
                 <button type="button" className="text-[10px] technical-mono opacity-40 uppercase font-black tracking-widest hover:opacity-100 transition-opacity">PRO_TIER</button>
               </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {MARKETPLACE_ITEMS.map(item => (
                  <div key={item.id} className="p-8 glass border border-white/5 flex flex-col hover:border-synapse-purple/30 transition-all group">
                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h4 className="text-sm font-black technical-mono uppercase tracking-widest mb-1">{item.name}</h4>
                        <p className="text-[10px] technical-mono opacity-40 leading-relaxed uppercase">{item.description}</p>
                      </div>
                      <span className="text-lg font-black technical-mono synapse-purple-text">{item.cost} STK</span>
                    </div>
                    <button type="button" className={`mt-auto w-full py-4 technical-mono text-[10px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2 ${(wallet?.tokens || 0) >= item.cost ? 'bg-synapse-purple text-white hover:bg-synapse-purple/80' : 'bg-white/5 text-white/20 cursor-not-allowed border border-white/5'}`}>
                      {(wallet?.tokens || 0) >= item.cost ? <>AUTHORIZE_TRADE <ArrowRight size={14} /></> : 'INSUFFICIENT_CREDIT'}
                    </button>
                  </div>
                ))}
             </div>
          </div>

          <div className="p-8 glass hud-border border-dashed border-synapse-purple/30 flex items-center gap-6 overflow-hidden relative">
            <div className="absolute right-[-20px] top-[-20px] opacity-[0.03] rotate-12">
               <ShieldCheck size={200} />
            </div>
            <div className="p-4 bg-synapse-purple/10 rounded-full border border-synapse-purple/30">
               <TrendingUp size={24} className="synapse-purple-text" />
            </div>
            <div className="flex-grow">
               <h4 className="text-xs font-black technical-mono uppercase tracking-widest mb-1">Staking Nodes</h4>
               <p className="text-[10px] technical-mono opacity-40 uppercase leading-relaxed max-w-sm">
                 Stake your STK during 70.3 training blocks to unlock higher neural-multiplier bonuses.
               </p>
            </div>
            <button type="button" className="glass px-6 py-3 technical-mono text-[10px] font-black uppercase tracking-widest hover:bg-white/5 whitespace-nowrap z-10">
              STAKE_CREDIT [BETA]
            </button>
          </div>
        </div>
      </main>

      <footer className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] technical-mono opacity-20 gap-4 uppercase">
        <p className="tracking-widest flex items-center gap-2">
          <Coins size={12} /> TOTAL_CIRCULATION: 1.2M STK
        </p>
        <p className="tracking-[0.4em]">SYNAPSE NEXUS // FINANCIAL_LAYER_ROLLOUT</p>
      </footer>
    </div>
  );
}