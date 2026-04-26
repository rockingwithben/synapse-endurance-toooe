"use client";

import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { 
  Calendar,
  Waves,
  Beef,
  Bike,
  Info
} from 'lucide-react';

import { TechLang, translations } from '@/src/lib/i18n';

export default function DailyBriefing({ status, protocol, lang = 'EN' }: { status: string; protocol: string; lang?: TechLang }) {
  const t = translations[lang];
  return (
    <div className="glass p-5 md:p-6 hud-border flex-grow group">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xs technical-mono opacity-50 uppercase tracking-[0.2em] mb-1">{t.protocol_title}</h2>
          <p className={`text-lg font-black technical-mono ${status === 'CRITICAL' ? 'text-red-500' : status === 'OPTIMAL' ? 'synapse-purple-text' : 'neon-green-text'}`}>
            {t.status_label}: {t.statuses[status as keyof typeof t.statuses] || status}
          </p>
        </div>
        <Calendar className="text-white/20 group-hover:text-neon-green transition-colors" size={16} />
      </div>
      
      <div className="space-y-6">
        <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
          <p className="text-[10px] technical-mono uppercase opacity-40 mb-2">{t.active_directive}</p>
          <p className="text-sm font-medium leading-relaxed italic text-white/90">
            {protocol}
          </p>
        </div>

        <div className="space-y-4 pt-4">
          <ProtocolItem 
            phase="01" 
            category="Activation" 
            title="Endurance Base Swim" 
            desc="3,500m Main Set @ 1:25/100m pace"
            active
            icon={<Waves size={16} />}
          />
        </div>
        <ProtocolItem 
          phase="02" 
          category="Nutrition" 
          title="Post-Load Refuel" 
          desc="75g Carb / 30g Protein / Electrolyte Stack"
          icon={<Beef size={16} />}
        />
        <ProtocolItem 
          phase="03" 
          category="Performance" 
          title="Low-Cadence Climb" 
          desc="90m Zone 3 Power Intervals"
          icon={<Bike size={16} />}
        />

        <div className="mt-8 pt-8 border-t border-white/5">
          <p className="text-[10px] technical-mono uppercase mb-4 opacity-40">{t.mission_parameters}</p>
          <div className="grid grid-cols-2 gap-4">
            <ParameterCard label="TARGET TSS" value="142" />
            <ParameterCard label="INTENSITY" value="0.88" />
          </div>
        </div>
      </div>
      
      <motion.div 
        whileHover={{ scale: 1.01 }}
        className="mt-6 p-4 bg-synapse-purple/5 border border-synapse-purple/20 rounded-lg flex gap-3 transition-all"
      >
        <div className="synapse-purple-bg w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0">
          <Info className="text-white" size={14} />
        </div>
        <div>
          <p className="text-[9px] technical-mono synapse-purple-text uppercase font-black">Sync Insight</p>
          <p className="text-xs italic text-white/70 leading-tight">
            &quot;Sleep cycle detected a 12min reduction in REM.&quot;
          </p>
        </div>
      </motion.div>
    </div>
  );
}

function ProtocolItem({ phase, category, title, desc, active, icon }: { phase: string, category: string, title: string, desc: string, active?: boolean, icon: ReactNode }) {
  return (
    <div className={`relative pl-5 py-1 transition-all ${active ? 'border-l-2 border-neon-green' : 'border-l-2 border-white/5 hover:border-white/20'}`}>
      <div className="flex items-center gap-2 mb-1">
        <p className={`text-[10px] technical-mono uppercase font-bold tracking-wider ${active ? 'neon-green-text' : 'opacity-40'}`}>
          Phase {phase}: {category}
        </p>
      </div>
      <div className="flex items-start justify-between">
        <div>
          <h3 className={`text-lg font-black uppercase tracking-tight ${active ? 'text-white' : 'text-white/60'}`}>{title}</h3>
          <p className="text-sm opacity-60 font-light italic mt-0.5">{desc}</p>
        </div>
        <div className={`mt-1 ${active ? 'neon-green-text' : 'opacity-20'}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

function ParameterCard({ label, value }: { label: string, value: string }) {
  return (
    <div className="bg-white/3 p-4 rounded-lg border border-white/5 group hover:border-white/10 transition-all">
      <p className="text-[9px] opacity-30 font-bold mb-1 tracking-widest">{label}</p>
      <p className="text-2xl font-black technical-mono group-hover:neon-green-text transition-colors">{value}</p>
    </div>
  );
}
