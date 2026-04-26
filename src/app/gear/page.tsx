"use client";

import { motion } from 'motion/react';
import {
  Footprints,
  Bike,
  Wrench,
  Battery,
  AlertTriangle,
  Plus
} from 'lucide-react';

// Move static data outside component to avoid re-creation on every render
const SHOES = [
  { name: 'ALPHAFLY_3_CARBON', dist: 285, limit: 300, status: 'CRITICAL' as const },
  { name: 'VAPORFLY_2_LITE', dist: 42, limit: 400, status: 'READY' as const },
];

const BIKES = [
  { name: 'CANYON_SPEEDMAX_CFX', lastService: '45_DAYS_AGO', chainDist: 850, chainLimit: 3000 },
];

export default function GearLocker() {
  return (
    <div className="relative min-h-screen p-6 md:p-10 bg-deep-black text-white selection:bg-neon-green">
      <header className="mb-12">
        <h1 className="text-4xl font-black technical-mono italic uppercase tracking-tighter mb-2">The_Gear_Locker</h1>
        <p className="text-[10px] technical-mono opacity-40 uppercase tracking-[0.4em]">Equipment Life-Cycle Management Node</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-6">
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-xs font-black technical-mono uppercase tracking-widest flex items-center gap-3">
              <Footprints size={16} className="text-neon-green" /> Running_Footwear
            </h2>
            <button type="button" className="p-1 glass hover:bg-white/5"><Plus size={14} /></button>
          </div>

          <div className="space-y-4">
            {SHOES.map(shoe => {
              const wearPercent = Math.min((shoe.dist / Math.max(shoe.limit, 1)) * 100, 100);
              const isCritical = shoe.dist > shoe.limit * 0.9;

              return (
                <div key={shoe.name} className="glass p-6 hud-border relative overflow-hidden group">
                  <div className="flex justify-between items-start mb-4 relative z-10">
                    <div>
                      <h3 className="text-lg font-black technical-mono uppercase italic">{shoe.name}</h3>
                      <p className="text-[9px] technical-mono opacity-40 uppercase font-black">{shoe.dist} KM / {shoe.limit} KM</p>
                    </div>
                    {isCritical && <AlertTriangle size={18} className="text-red-500 animate-pulse" />}
                  </div>

                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/10 relative z-10">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${wearPercent}%` }}
                      className={`h-full ${shoe.status === 'CRITICAL' ? 'bg-red-500 shadow-[0_0_10px_#EF4444]' : 'bg-neon-green'}`}
                    />
                  </div>

                  {shoe.status === 'CRITICAL' && (
                    <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded flex items-center gap-3 relative z-10">
                      <AlertTriangle size={14} className="text-red-500" />
                      <p className="text-[8px] technical-mono font-black uppercase text-red-500 tracking-widest">Efficiency_Warning: Foam degradation detected beyond 90% threshold.</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex justify-between items-end mb-4">
            <h2 className="text-xs font-black technical-mono uppercase tracking-widest flex items-center gap-3">
              <Bike size={16} className="text-synapse-purple" /> Cycling_Arsenal
            </h2>
            <button type="button" className="p-1 glass hover:bg-white/5"><Plus size={14} /></button>
          </div>

          <div className="space-y-4">
            {BIKES.map(bike => (
              <div key={bike.name} className="glass p-6 hud-border">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-lg font-black technical-mono uppercase italic">{bike.name}</h3>
                  <div className="text-right">
                    <p className="text-[8px] technical-mono opacity-40 uppercase font-black">Last_Full_Service</p>
                    <p className="text-xs font-black technical-mono text-synapse-purple">{bike.lastService}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="p-4 bg-white/5 border border-white/10 rounded">
                    <div className="flex items-center gap-2 mb-2">
                      <Battery size={14} className="opacity-40" />
                      <p className="text-[9px] technical-mono opacity-40 uppercase font-black">Di2_Battery</p>
                    </div>
                    <p className="text-xl font-black technical-mono">82%</p>
                  </div>

                  <div className="p-4 bg-white/5 border border-white/10 rounded">
                    <div className="flex items-center gap-2 mb-2">
                      <Wrench size={14} className="opacity-40" />
                      <p className="text-[9px] technical-mono opacity-40 uppercase font-black">Chain_Wear</p>
                    </div>
                    <p className="text-xl font-black technical-mono">{bike.chainDist}<span className="text-[10px] opacity-30">KM</span></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <footer className="mt-20 pt-8 border-t border-white/5 flex gap-10 text-[10px] technical-mono opacity-20 uppercase tracking-[0.4em]">
        <p>ALL_DATA_SYNCED_TO_EQUIPMENT_CORE</p>
        <p>V8.1 // ASSET_REGISTRY</p>
      </footer>
    </div>
  );
}