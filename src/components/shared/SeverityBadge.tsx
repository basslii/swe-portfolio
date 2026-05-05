'use client';

import { cn } from '@/lib/utils';
import type { RiskSeverity } from '@/models';

const config: Record<RiskSeverity, { label: string; className: string }> = {
  critical: {
    label: 'Critical',
    className: 'bg-red-500/15 text-red-400 ring-1 ring-red-500/30',
  },
  high: {
    label: 'High',
    className: 'bg-orange-500/15 text-orange-400 ring-1 ring-orange-500/30',
  },
  medium: {
    label: 'Medium',
    className: 'bg-yellow-500/15 text-yellow-400 ring-1 ring-yellow-500/30',
  },
  low: {
    label: 'Low',
    className: 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30',
  },
  info: {
    label: 'Info',
    className: 'bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30',
  },
};

interface Props {
  severity: RiskSeverity;
  size?: 'sm' | 'md';
  className?: string;
}

export function SeverityBadge({ severity, size = 'md', className }: Props) {
  const { label, className: base } = config[severity];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
        base,
        className,
      )}
    >
      <span
        className={cn(
          'h-1.5 w-1.5 rounded-full',
          severity === 'critical' && 'bg-red-400',
          severity === 'high' && 'bg-orange-400',
          severity === 'medium' && 'bg-yellow-400',
          severity === 'low' && 'bg-emerald-400',
          severity === 'info' && 'bg-blue-400',
        )}
      />
      {label}
    </span>
  );
}
