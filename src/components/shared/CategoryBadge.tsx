'use client';

import { cn } from '@/lib/utils';
import type { RiskCategory } from '@/models';

const config: Record<RiskCategory, { label: string; className: string }> = {
  operational: {
    label: 'Operational',
    className: 'bg-sky-500/12 text-sky-400 ring-1 ring-sky-500/25',
  },
  financial: {
    label: 'Financial',
    className: 'bg-emerald-500/12 text-emerald-400 ring-1 ring-emerald-500/25',
  },
  compliance: {
    label: 'Compliance',
    className: 'bg-violet-500/12 text-violet-400 ring-1 ring-violet-500/25',
  },
  vendor: {
    label: 'Vendor',
    className: 'bg-orange-500/12 text-orange-400 ring-1 ring-orange-500/25',
  },
  delivery: {
    label: 'Delivery',
    className: 'bg-teal-500/12 text-teal-400 ring-1 ring-teal-500/25',
  },
  security: {
    label: 'Security',
    className: 'bg-red-500/12 text-red-400 ring-1 ring-red-500/25',
  },
  strategic: {
    label: 'Strategic',
    className: 'bg-amber-500/12 text-amber-400 ring-1 ring-amber-500/25',
  },
};

interface Props {
  category: RiskCategory;
  size?: 'sm' | 'md';
  className?: string;
}

export function CategoryBadge({ category, size = 'md', className }: Props) {
  const { label, className: base } = config[category];
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium capitalize',
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-2.5 py-1 text-xs',
        base,
        className,
      )}
    >
      {label}
    </span>
  );
}
