"use client"

import { motion } from "framer-motion"
import { Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "Alex redesigned our entire SaaS dashboard from scratch. The new experience is night and day — upsell revenue increased 34% in the first quarter after launch. The work was exceptional in every sense.",
    name: "Marcus Reid",
    role: "CTO",
    company: "Luminary",
    initials: "MR",
    accent: "#6366f1",
  },
  {
    quote:
      "Working with Alex was unlike any design engagement we've had. They have a rare gift for balancing sharp aesthetics with business outcomes. Our brand finally looks the way it always should have.",
    name: "Yuki Tanaka",
    role: "Creative Lead",
    company: "Velo",
    initials: "YT",
    accent: "#8b5cf6",
  },
  {
    quote:
      "Alex took our banking app from confusing to compelling. User drop-off rates fell by 60% and our NPS jumped 40 points post-launch. I'd work with them again without hesitation.",
    name: "Priya Anand",
    role: "Founder",
    company: "Orbit",
    initials: "PA",
    accent: "#a855f7",
  },
]

export default function Testimonials() {
  return (
    <section className="py-32 px-6 bg-[#060606]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <span className="text-xs font-medium text-indigo-400 uppercase tracking-[0.2em]">
            Social Proof
          </span>
          <h2 className="mt-3 text-5xl md:text-6xl font-bold text-white tracking-tight">
            What Clients Say
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.12 }}
              className="relative p-7 rounded-2xl border border-white/8 bg-white/3 backdrop-blur-sm hover:border-white/15 hover:bg-white/5 transition-all duration-400 flex flex-col gap-6 group"
            >
              {/* Quote icon */}
              <Quote
                size={28}
                className="text-white/10 group-hover:text-white/15 transition-colors"
              />

              {/* Quote text */}
              <p className="text-zinc-300 text-sm leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>

              {/* Author */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/8">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold text-white shrink-0"
                  style={{ background: `${t.accent}30`, border: `1px solid ${t.accent}40` }}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{t.name}</p>
                  <p className="text-zinc-500 text-xs">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>

              {/* Bottom accent */}
              <div
                className="absolute bottom-0 left-7 right-7 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ background: `linear-gradient(90deg, transparent, ${t.accent}50, transparent)` }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
