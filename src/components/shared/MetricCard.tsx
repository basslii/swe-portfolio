'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface Props {
  label: string;
  value: string | number;
  subtitle?: string;
  trend?: number;
  trendLabel?: string;
  icon?: React.ReactNode;
  variant?: 'default' | 'critical' | 'warning' | 'success' | 'info';
  className?: string;
  delay?: number;
}

const variantStyles: Record<string, string> = {
  default: 'border-white/7',
  critical: 'border-red-500/20 bg-red-500/5',
  warning: 'border-orange-500/20 bg-orange-500/5',
  success: 'border-emerald-500/20 bg-emerald-500/5',
  info: 'border-blue-500/20 bg-blue-500/5',
};

const variantValueStyles: Record<string, string> = {
  default: 'text-white',
  critical: 'text-red-400',
  warning: 'text-orange-400',
  success: 'text-emerald-400',
  info: 'text-blue-400',
};

export function MetricCard({
  label,
  value,
  subtitle,
  trend,
  trendLabel,
  icon,
  variant = 'default',
  className,
  delay = 0,
}: Props) {
  const isPositiveTrend = trend !== undefined && trend < 0;
  const isNegativeTrend = trend !== undefined && trend > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: 'easeOut' }}
      className={cn(
        'glass-card rounded-xl p-5 border',
        variantStyles[variant],
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
            {label}
          </p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: delay + 0.15 }}
            className={cn('text-2xl font-semibold tabular-nums', variantValueStyles[variant])}
          >
            {value}
          </motion.p>
          {subtitle && (
            <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
          )}
          {trend !== undefined && (
            <div className="mt-2 flex items-center gap-1">
              {isPositiveTrend ? (
                <TrendingDown className="h-3 w-3 text-emerald-400" />
              ) : isNegativeTrend ? (
                <TrendingUp className="h-3 w-3 text-red-400" />
              ) : (
                <Minus className="h-3 w-3 text-slate-400" />
              )}
              <span
                className={cn(
                  'text-xs font-medium',
                  isPositiveTrend
                    ? 'text-emerald-400'
                    : isNegativeTrend
                      ? 'text-red-400'
                      : 'text-slate-400',
                )}
              >
                {Math.abs(trend)}%{trendLabel ? ` ${trendLabel}` : ' vs last month'}
              </span>
            </div>
          )}
        </div>
        {icon && (
          <div className="flex-shrink-0 p-2.5 rounded-lg bg-white/5 border border-white/8">
            {icon}
          </div>
        )}
      </div>
    </motion.div>
  );
}
