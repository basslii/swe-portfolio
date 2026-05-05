'use client';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1] as const;

const SOCIAL = [
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/' },
  { label: 'Twitter / X', href: 'https://x.com/' },
];

export function SocialConnect() {
  return (
    <section id="contact" className="py-32 px-6 max-w-7xl mx-auto border-t border-neutral-900">
      <div className="max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <p className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-12">Contact</p>

          <h2 className="text-[clamp(2.2rem,5.5vw,4rem)] font-semibold text-white leading-[1.05] tracking-[-0.03em] mb-6">
            Let&apos;s work<br />together.
          </h2>

          <p className="text-neutral-400 text-[15px] leading-relaxed mb-12 max-w-[40ch]">
            Open to senior engineering roles, consulting engagements,
            and collaborative projects.
          </p>

          <a
            href="mailto:bazlinabil100797@gmail.com"
            className="group inline-flex items-center gap-2 text-[15px] font-medium text-white hover:text-neutral-300 transition-colors duration-200"
          >
            bazlinabil100797@gmail.com
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <div className="mt-12 flex items-center gap-8">
            {SOCIAL.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-neutral-600 hover:text-neutral-200 transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
