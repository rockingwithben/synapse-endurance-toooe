"use client";

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, Scan, Upload, Activity, ShieldCheck, AlertCircle } from 'lucide-react';

interface VisionLabProps {
  onAnalyze: (bodyFat: number, visualReadyScore: number) => void;
  missionColor: string;
}

export default function VisionLab({ onAnalyze, missionColor }: VisionLabProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [results, setResults] = useState<{ bf: number; ready: number } | null>(null);
  const [showCamera, setShowCamera] = useState(false);

  const startScan = () => {
    setIsScanning(true);
    setProgress(0);
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          completeScan();
          return 100;
        }
        return p + 2;
      });
    }, 50);
  };

  const completeScan = () => {
    // Mock AI Vision Logic
    const bf = 10 + Math.random() * 5;
    const ready = 85 + Math.random() * 15;
    setResults({ bf, ready });
    setIsScanning(false);
    onAnalyze(bf, ready);
  };

  return (
    <div className="glass p-6 hud-border relative overflow-hidden group">
      <div className="absolute inset-x-0 top-0 h-1 bg-white/5 overflow-hidden">
        {isScanning && (
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full"
            style={{ backgroundColor: missionColor }}
          />
        )}
      </div>

      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[10px] technical-mono opacity-50 uppercase tracking-[0.2em]">VisionLab // Ab_Scan Framework</h3>
        <Scan size={14} className={isScanning ? 'animate-pulse' : ''} style={{ color: missionColor }} />
      </div>

      {!results ? (
        <div className="space-y-6">
          <div className="aspect-square w-full rounded-xl border-2 border-dashed border-white/10 flex flex-col items-center justify-center p-6 text-center group-hover:border-white/20 transition-all">
            <Camera size={48} className="opacity-20 mb-4 group-hover:scale-110 transition-transform" />
            <p className="text-xs technical-mono opacity-50 uppercase tracking-widest leading-relaxed">
              Upload physique photo for Neural Body-Comp analysis
            </p>
          </div>

          <button 
            onClick={startScan}
            disabled={isScanning}
            className="w-full py-4 glass technical-mono text-[10px] font-black uppercase tracking-[0.3em] flex items-center justify-center gap-2 transition-all hover:bg-white/5 active:scale-95"
          >
            {isScanning ? `ANALYZING_NODES ${progress}%` : <>START_AB_SCAN <Activity size={14} /></>}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/5 p-4 rounded border border-white/10 text-center">
              <p className="text-[9px] opacity-40 technical-mono uppercase mb-1">Neural Body Fat</p>
              <p className="text-2xl font-black technical-mono" style={{ color: missionColor }}>{results.bf.toFixed(1)}%</p>
            </div>
            <div className="bg-white/5 p-4 rounded border border-white/10 text-center">
              <p className="text-[9px] opacity-40 technical-mono uppercase mb-1">Visual Readiness</p>
              <p className="text-2xl font-black technical-mono" style={{ color: missionColor }}>{results.ready.toFixed(0)}</p>
            </div>
          </div>

          <div className="p-4 bg-synapse-purple/5 border border-synapse-purple/20 rounded flex items-start gap-3">
             <ShieldCheck size={16} className="synapse-purple-text mt-0.5" />
             <div className="text-[10px] italic opacity-70 leading-relaxed uppercase">
               Neural Sync verified. Body composition indicates optimal power-to-weight ratio for upcoming Threshold sessions.
             </div>
          </div>

          <button 
            onClick={() => setResults(null)}
            className="w-full py-2 technical-mono text-[8px] opacity-30 hover:opacity-100 transition-opacity uppercase tracking-widest"
          >
            RE_SCAN_TARGET
          </button>
        </div>
      )}

      {isScanning && (
        <div className="absolute inset-0 pointer-events-none flex flex-col justify-center items-center">
          <div className="w-full h-px bg-white/20 animate-scan pointer-events-none" style={{ backgroundColor: missionColor, boxShadow: `0 0 20px ${missionColor}` }} />
        </div>
      )}
    </div>
  );
}
