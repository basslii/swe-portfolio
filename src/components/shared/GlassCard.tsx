'use client';

import { cn } from '@/lib/utils';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface Props extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export function GlassCard({ children, className, hover = false, glow = false, ...props }: Props) {
  return (
    <motion.div
      className={cn(
        'glass-card rounded-xl overflow-hidden',
        hover &&
          'transition-all duration-300 hover:border-white/15 cursor-pointer',
        glow && 'glow-cyan',
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
