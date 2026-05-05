'use client';

import { cn } from '@/lib/utils';
import type { RiskStatus } from '@/models';

const config: Record<RiskStatus, { label: string; className: string }> = {
  open: {
    label: 'Open',
    className: 'bg-slate-500/15 text-slate-300 ring-1 ring-slate-500/30',
  },
  in_progress: {
    label: 'In Progress',
    className: 'bg-blue-500/15 text-blue-400 ring-1 ring-blue-500/30',
  },
  mitigated: {
    label: 'Mitigated',
    className: 'bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30',
  },
  accepted: {
    label: 'Accepted',
    className: 'bg-purple-500/15 text-purple-400 ring-1 ring-purple-500/30',
  },
  closed: {
    label: 'Closed',
    className: 'bg-slate-500/10 text-slate-500 ring-1 ring-slate-500/20',
  },
};

interface Props {
  status: RiskStatus;
  size?: 'sm' | 'md';
  className?: string;
}

export function StatusBadge({ status, size = 'md', className }: Props) {
  const { label, className: base } = config[status];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
        base,
        className,
      )}
    >
      {label}
    </span>
  );
}
