"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const skills = [
  "Figma", "Framer", "After Effects", "Principle",
  "React", "TypeScript", "Design Systems", "Brand Strategy",
  "User Research", "Prototyping", "Motion Design", "Accessibility",
]

const stats = [
  { value: "10+", label: "Years" },
  { value: "60+", label: "Projects" },
  { value: "25+", label: "Clients" },
  { value: "6", label: "Awards" },
]

export default function About() {
  return (
    <section id="about" className="py-32 px-6 bg-[#060606]">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Portrait column */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative w-full max-w-md mx-auto lg:mx-0">
              {/* Glow behind portrait */}
              <div className="absolute -inset-4 bg-indigo-600/10 rounded-3xl blur-2xl" />

              {/* Portrait */}
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] border border-white/8">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=85&auto=format&fit=crop"
                  alt="Alex Chen — Senior UI/UX Designer"
                  fill
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  sizes="(max-width: 1024px) 80vw, 400px"
                />
                {/* Overlay label */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="bg-black/60 backdrop-blur-md rounded-xl px-4 py-3 border border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-white font-semibold text-sm">Alex Chen</p>
                      <p className="text-zinc-400 text-xs">San Francisco, CA</p>
                    </div>
                    <span className="flex items-center gap-1.5 text-emerald-400 text-xs">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                      Open
                    </span>
                  </div>
                </div>
              </div>

              {/* Stats strip */}
              <div className="mt-4 grid grid-cols-4 gap-2">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="bg-white/4 border border-white/8 rounded-xl p-3 text-center"
                  >
                    <div className="text-xl font-bold text-white">{stat.value}</div>
                    <div className="text-[10px] text-zinc-500 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Text column */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
            className="flex flex-col gap-8"
          >
            <div>
              <span className="text-xs font-medium text-indigo-400 uppercase tracking-[0.2em]">
                About Me
              </span>
              <h2 className="mt-3 text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
                Designing at the intersection of craft and strategy
              </h2>
            </div>

            <div className="flex flex-col gap-4 text-zinc-400 leading-relaxed">
              <p>
                I&apos;m a Senior UI/UX Designer and Creative Director based in San Francisco
                with over 10 years of experience helping companies build products people love.
                I specialize in translating complex problems into elegant, intuitive interfaces —
                from early-stage startups to Fortune 500 enterprises.
              </p>
              <p>
                My work lives at the intersection of strategy, psychology, and craft. I believe
                great design is invisible: it guides without demanding attention, and delights
                without distracting. Every pixel is a decision — I make those decisions
                intentionally.
              </p>
              <p>
                When I&apos;m not designing, I&apos;m mentoring junior designers, writing about design
                systems, or hiking the trails around the Bay Area.
              </p>
            </div>

            {/* Skills */}
            <div>
              <p className="text-sm text-zinc-500 mb-3 uppercase tracking-wider text-xs">Tools &amp; Skills</p>
              <div className="flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs px-3 py-1.5 rounded-full border border-white/10 bg-white/4 text-zinc-300 hover:border-indigo-500/40 hover:bg-indigo-500/10 hover:text-indigo-300 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-4 pt-2">
              <a
                href="/resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
              >
                Download Resume
              </a>
              <a
                href="mailto:alex@alexchen.design"
                className="text-sm text-zinc-500 hover:text-white transition-colors"
              >
                alex@alexchen.design
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
