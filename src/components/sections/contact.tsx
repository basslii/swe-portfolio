"use client"

import { motion } from "framer-motion"
import { Mail, ExternalLink, GitBranch, Link2 } from "lucide-react"
import { LiquidButton } from "@/components/ui/liquid-glass-button"

const socials = [
  { label: "Email", icon: Mail, href: "mailto:alex@alexchen.design" },
  { label: "LinkedIn", icon: Link2, href: "https://linkedin.com/in/alexchendesign" },
  { label: "GitHub", icon: GitBranch, href: "https://github.com/alexchendesign" },
  { label: "Website", icon: ExternalLink, href: "#" },
]

export default function Contact() {
  return (
    <section id="contact" className="relative py-40 px-6 bg-[#080808] overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-indigo-600/10 rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[300px] bg-violet-600/8 rounded-full blur-[80px]" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center gap-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex flex-col items-center gap-5"
        >
          <span className="text-xs font-medium text-indigo-400 uppercase tracking-[0.2em]">
            Let&apos;s Talk
          </span>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight">
            Ready to build something{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400 bg-clip-text text-transparent">
              extraordinary?
            </span>
          </h2>
          <p className="text-zinc-500 max-w-lg text-lg leading-relaxed">
            I&apos;m currently available for freelance engagements and full-time opportunities.
            Let&apos;s talk about your next project.
          </p>
        </motion.div>

        {/* LiquidButton CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.15 }}
          className="relative h-[100px] flex items-center"
        >
          <LiquidButton
            onClick={() => window.open("mailto:alex@alexchen.design", "_blank")}
            className="text-white font-semibold text-base px-10"
          >
            Send a Message
          </LiquidButton>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.25 }}
          className="flex items-center gap-3"
        >
          {socials.map((social) => {
            const Icon = social.icon
            return (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-white/12 flex items-center justify-center text-zinc-500 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all"
              >
                <Icon size={16} />
              </a>
            )
          })}
        </motion.div>

        {/* Footer note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-xs text-zinc-700 pt-8 border-t border-white/5 w-full"
        >
          © 2024 Alex Chen. Designed &amp; built with care in San Francisco.
        </motion.p>
      </div>
    </section>
  )
}
