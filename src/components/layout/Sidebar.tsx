'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import {
  LayoutDashboard,
  ShieldAlert,
  BrainCircuit,
  FileBarChart2,
  Bell,
  ChevronRight,
  Menu,
  X,
  Shield,
  Settings,
  HelpCircle,
  LogOut,
  TrendingUp,
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  {
    label: 'Dashboard',
    href: '/riskops/dashboard',
    icon: LayoutDashboard,
  },
  {
    label: 'Risk Register',
    href: '/riskops/risks',
    icon: ShieldAlert,
  },
  {
    label: 'AI Insights',
    href: '/riskops/insights',
    icon: BrainCircuit,
    badge: '4',
  },
  {
    label: 'Reports',
    href: '/riskops/reports',
    icon: FileBarChart2,
  },
  {
    label: 'Alerts',
    href: '/riskops/alerts',
    badge: '5',
    icon: Bell,
  },
];

const bottomItems = [
  { label: 'Trending', href: '#', icon: TrendingUp },
  { label: 'Settings', href: '#', icon: Settings },
  { label: 'Help', href: '#', icon: HelpCircle },
];

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-white/7 flex-shrink-0">
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="relative">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-600 flex items-center justify-center shadow-lg">
              <Shield className="h-4 w-4 text-white" />
            </div>
            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-cyan-500 to-violet-600 blur-md opacity-40 group-hover:opacity-60 transition-opacity" />
          </div>
          <div>
            <span className="text-sm font-bold text-white tracking-tight">RiskOps</span>
            <span className="text-sm font-bold gradient-text"> AI</span>
            <p className="text-[10px] text-slate-500 leading-none mt-0.5">Enterprise Risk Intelligence</p>
          </div>
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-4 space-y-0.5">
        <p className="px-2 pb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
          Platform
        </p>
        {navItems.map((item) => {
          const active = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group relative',
                active
                  ? 'bg-cyan-500/12 text-cyan-400 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.05)]'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-white/5',
              )}
            >
              {active && (
                <motion.div
                  layoutId="nav-active"
                  className="absolute inset-0 rounded-lg bg-cyan-500/10 border border-cyan-500/20"
                  transition={{ duration: 0.2 }}
                />
              )}
              <item.icon
                className={cn(
                  'h-4 w-4 relative z-10 transition-colors',
                  active ? 'text-cyan-400' : 'text-slate-500 group-hover:text-slate-300',
                )}
              />
              <span className="relative z-10">{item.label}</span>
              {item.badge && (
                <span className="relative z-10 ml-auto text-[10px] font-bold bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-full ring-1 ring-red-500/30">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        <div className="pt-4">
          <p className="px-2 pb-2 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">
            System
          </p>
          {bottomItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-500 hover:text-slate-300 hover:bg-white/5 transition-all duration-200"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      {/* User */}
      <div className="flex-shrink-0 border-t border-white/7 p-3">
        <div className="flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-white/5 cursor-pointer transition-colors group">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500/30 to-violet-500/30 flex items-center justify-center ring-1 ring-white/10 flex-shrink-0">
            <span className="text-xs font-bold text-cyan-400">AH</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-slate-200 truncate">Amir Hassan</p>
            <p className="text-[10px] text-slate-500 truncate">Chief Risk Officer</p>
          </div>
          <LogOut className="h-3.5 w-3.5 text-slate-600 group-hover:text-slate-400 transition-colors" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:flex flex-col w-60 flex-shrink-0 h-screen sticky top-0 border-r border-white/7 bg-[oklch(0.082_0.018_258)]">
        <SidebarContent />
      </aside>

      {/* Mobile trigger */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg glass-card border border-white/10"
      >
        <Menu className="h-4 w-4 text-slate-300" />
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileOpen(false)}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="lg:hidden fixed left-0 top-0 z-50 w-64 h-full bg-[oklch(0.082_0.018_258)] border-r border-white/7"
            >
              <button
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-lg hover:bg-white/5"
              >
                <X className="h-4 w-4 text-slate-400" />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
