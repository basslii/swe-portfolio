'use client';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1] as const;

export function Component() {
  return (
    <section className="relative min-h-svh flex flex-col justify-between px-6 pt-28 pb-12 max-w-7xl mx-auto">
      {/* Available indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="flex justify-end"
      >
        <div className="flex items-center gap-2 text-xs font-mono text-neutral-500 tracking-widest uppercase">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
          </span>
          Available for work
        </div>
      </motion.div>

      {/* Name + Role */}
      <div className="flex-1 flex flex-col justify-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease }}
        >
          <h1 className="text-[clamp(3.5rem,9.5vw,8.5rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-white">
            Nabil Bazli
          </h1>
          <h2 className="mt-5 text-[clamp(1.1rem,2.8vw,2.2rem)] font-normal leading-tight tracking-[-0.02em] text-neutral-500">
            Senior Software Engineer
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease, delay: 0.18 }}
          className="mt-8 max-w-[44ch] text-base text-neutral-400 leading-[1.7]"
        >
          8+ years building distributed systems, event-driven architectures,
          and polished React interfaces — from early-stage startups to enterprise platforms.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
          className="mt-10 flex items-center gap-5"
        >
          <a
            href="#work"
            className="group inline-flex items-center gap-2 bg-white text-black text-sm font-medium px-6 py-2.5 rounded-full hover:bg-neutral-100 transition-colors duration-200 cursor-pointer"
          >
            View Work
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 text-sm text-neutral-400 hover:text-white transition-colors duration-200 cursor-pointer"
          >
            Get in Touch
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </motion.div>
      </div>

      {/* Bottom stats */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.55 }}
        className="flex items-center gap-8 pt-8 border-t border-neutral-900"
      >
        {[
          { value: '8+', label: 'Years experience' },
          { value: '50+', label: 'Projects shipped' },
          { value: 'Full-Stack', label: 'Engineering' },
        ].map((stat, i) => (
          <div key={i} className="flex items-baseline gap-2">
            <span className="text-lg font-semibold text-white tabular-nums">{stat.value}</span>
            <span className="text-sm text-neutral-600">{stat.label}</span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}