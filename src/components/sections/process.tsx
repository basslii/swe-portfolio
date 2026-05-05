"use client"

import { motion } from "framer-motion"
import { Search, Target, Layers, Rocket } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Discover",
    description:
      "Deep-dive research: stakeholder interviews, competitive analysis, and user studies to fully understand the problem space before touching a single pixel.",
    accent: "#6366f1",
  },
  {
    number: "02",
    icon: Target,
    title: "Define",
    description:
      "Synthesize research into clear design principles, personas, and measurable success criteria. Ambiguity ends here — every decision has a reason.",
    accent: "#8b5cf6",
  },
  {
    number: "03",
    icon: Layers,
    title: "Design",
    description:
      "Rapid ideation from rough wireframes to high-fidelity prototypes, validated with real users at every stage. Iteration isn't a phase — it's the work.",
    accent: "#a855f7",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deliver",
    description:
      "Handoff-ready Figma files, component libraries, motion specs, and close collaboration with engineering to ensure the shipped product matches the vision.",
    accent: "#ec4899",
  },
]

export default function Process() {
  return (
    <section id="process" className="py-32 px-6 bg-[#080808]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="text-center mb-20"
        >
          <span className="text-xs font-medium text-indigo-400 uppercase tracking-[0.2em]">
            How I Work
          </span>
          <h2 className="mt-3 text-5xl md:text-6xl font-bold text-white tracking-tight">
            My Process
          </h2>
          <p className="mt-4 text-zinc-500 max-w-lg mx-auto">
            A disciplined, research-backed approach that scales from scrappy startups to enterprise product teams.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.1 }}
                className="group relative p-6 rounded-2xl border border-white/8 bg-white/3 backdrop-blur hover:border-white/15 hover:bg-white/5 transition-all duration-400"
              >
                {/* Step number */}
                <span className="text-[64px] font-black leading-none text-white/5 absolute top-4 right-5 select-none group-hover:text-white/8 transition-colors">
                  {step.number}
                </span>

                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: `${step.accent}18`, border: `1px solid ${step.accent}30` }}
                >
                  <Icon size={18} style={{ color: step.accent }} />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-zinc-500 leading-relaxed">{step.description}</p>

                {/* Bottom accent line */}
                <div
                  className="absolute bottom-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: `linear-gradient(90deg, transparent, ${step.accent}60, transparent)` }}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
