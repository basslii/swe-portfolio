'use client';

import { Bell, Search, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAlerts } from '@/hooks/useAlerts';
import Link from 'next/link';

interface Props {
  title: string;
  description?: string;
  breadcrumbs?: { label: string; href?: string }[];
}

export function Header({ title, description, breadcrumbs }: Props) {
  const { unreadCount } = useAlerts();

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="sticky top-0 z-30 flex items-center justify-between gap-4 px-6 py-4 border-b border-white/7 bg-[oklch(0.065_0.015_258/90%)] backdrop-blur-xl"
    >
      <div>
        {breadcrumbs && breadcrumbs.length > 0 && (
          <div className="flex items-center gap-1 mb-1">
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-1">
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-xs text-slate-400">{crumb.label}</span>
                )}
                {i < breadcrumbs.length - 1 && (
                  <ChevronRight className="h-3 w-3 text-slate-600" />
                )}
              </span>
            ))}
          </div>
        )}
        <h1 className="text-lg font-semibold text-white">{title}</h1>
        {description && (
          <p className="text-xs text-slate-500 mt-0.5">{description}</p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 border border-white/8 text-slate-500 text-sm w-52">
          <Search className="h-3.5 w-3.5 flex-shrink-0" />
          <span className="text-xs">Search risks...</span>
          <span className="ml-auto text-[10px] px-1.5 py-0.5 rounded bg-white/8 text-slate-600">
            ⌘K
          </span>
        </div>

        <Link
          href="/riskops/alerts"
          className="relative p-2 rounded-lg hover:bg-white/8 transition-colors border border-white/7"
        >
          <Bell className="h-4 w-4 text-slate-400" />
          {unreadCount > 0 && (
            <motion.span
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute -top-0.5 -right-0.5 h-4 w-4 flex items-center justify-center text-[9px] font-bold bg-red-500 text-white rounded-full"
            >
              {unreadCount}
            </motion.span>
          )}
        </Link>

        <div className="h-4 w-px bg-white/10" />

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-500/30 to-violet-500/30 flex items-center justify-center ring-1 ring-white/10">
            <span className="text-[10px] font-bold text-cyan-400">AH</span>
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-medium text-slate-200 leading-tight">Amir Hassan</p>
            <p className="text-[10px] text-slate-500 leading-tight">CRO</p>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
