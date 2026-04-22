"use client";

import { motion } from 'motion/react';
import { 
  Zap, 
  Users, 
  Coins, 
  Activity, 
  Settings, 
  ShieldCheck, 
  LayoutDashboard,
  Dumbbell,
  Shield,
  Trophy,
  Package,
  Terminal
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function NavHUD() {
  const pathname = usePathname();

  const NAV_ITEMS = [
    { name: 'DASHBOARD', icon: <LayoutDashboard size={16} />, path: '/dashboard' },
    { name: 'PULSE', icon: <Terminal size={16} />, path: '/pulse' },
    { name: 'ECONOMY', icon: <Coins size={16} />, path: '/economy' },
    { name: 'RACE', icon: <Trophy size={16} />, path: '/race' },
    { name: 'RECOVERY', icon: <Dumbbell size={16} />, path: '/recovery' },
    { name: 'GEAR', icon: <Package size={16} />, path: '/gear' },
    { name: 'TIERS', icon: <Shield size={16} />, path: '/tiers' },
    { name: 'PROFILE', icon: <Settings size={16} />, path: '/profile' },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] w-fit">
      <motion.nav 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="glass hud-border flex items-center gap-1 p-1 bg-black/40 backdrop-blur-2xl px-4"
      >
        {NAV_ITEMS.map((item) => (
          <Link 
            key={item.name} 
            href={item.path}
            className={`flex items-center gap-2 py-3 px-5 transition-all group relative ${pathname === item.path ? 'neon-green-text' : 'text-white/40 hover:text-white/70'}`}
          >
            {item.icon}
            <span className="text-[9px] technical-mono font-black tracking-widest hidden md:inline">{item.name}</span>
            {pathname === item.path && (
              <motion.div 
                layoutId="nav-active"
                className="absolute inset-0 bg-white/5 border-t-2 border-neon-green pointer-events-none"
              />
            )}
          </Link>
        ))}
      </motion.nav>
    </div>
  );
}
