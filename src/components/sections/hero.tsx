"use client"

import { motion } from "framer-motion"
import { ArrowDown, ArrowRight } from "lucide-react"
import { LiquidButton } from "@/components/ui/liquid-glass-button"

function FadeUp({ delay = 0, children, className }: { delay?: number; children: React.ReactNode; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut", delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-[#080808]">
      {/* Ambient gradient orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-indigo-600/12 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[120px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-purple-700/8 rounded-full blur-[100px]" />
      </div>

      {/* Subtle grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto flex flex-col items-center gap-8">
        {/* Available badge */}
        <FadeUp delay={0}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            Available for new projects
          </div>
        </FadeUp>

        {/* Name */}
        <FadeUp delay={0.1}>
          <h1 className="text-7xl sm:text-8xl md:text-[112px] font-bold tracking-tight leading-none">
            <span className="text-white">Alex</span>{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              Chen
            </span>
          </h1>
        </FadeUp>

        {/* Title */}
        <FadeUp delay={0.2}>
          <p className="text-lg md:text-xl text-zinc-500 font-light tracking-[0.2em] uppercase">
            Senior UI/UX Designer &amp; Creative Director
          </p>
        </FadeUp>

        {/* Tagline */}
        <FadeUp delay={0.3}>
          <p className="text-2xl md:text-3xl text-zinc-300 font-light leading-relaxed max-w-2xl">
            I craft digital experiences that{" "}
            <span className="italic text-zinc-500">feel inevitable.</span>
          </p>
        </FadeUp>

        {/* CTAs */}
        <FadeUp delay={0.45}>
          <div className="flex flex-col sm:flex-row items-center gap-5 mt-2">
            <LiquidButton
              onClick={() => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" })}
              className="text-white font-semibold text-base px-8"
            >
              View My Work
            </LiquidButton>

            <a
              href="#contact"
              className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors text-sm group"
            >
              Get in Touch
              <ArrowRight
                size={15}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>
          </div>
        </FadeUp>

        {/* Stats */}
        <FadeUp delay={0.55}>
          <div className="flex items-center gap-8 mt-8 pt-8 border-t border-white/8 justify-center flex-wrap">
            {[
              { value: "10+", label: "Years Experience" },
              { value: "60+", label: "Projects Shipped" },
              { value: "25+", label: "Happy Clients" },
              { value: "6", label: "Design Awards" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-zinc-500 mt-0.5 tracking-wide">{stat.label}</div>
              </div>
            ))}
          </div>
        </FadeUp>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-zinc-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ArrowDown size={16} className="text-zinc-600" />
        </motion.div>
      </motion.div>
    </section>
  )
}
