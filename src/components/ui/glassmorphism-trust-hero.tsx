'use client';
import { motion } from 'framer-motion';

const ease = [0.16, 1, 0.3, 1] as const;

const TECH = [
  'TypeScript', 'Java', 'Python', 'Go',
  'React', 'Next.js', 'Spring Boot', 'Node.js',
  'AWS', 'GCP', 'Kubernetes', 'Docker',
  'PostgreSQL', 'Redis', 'Kafka', 'Terraform',
];

export default function HeroSection() {
  return (
    <section id="about" className="py-32 px-6 max-w-7xl mx-auto border-t border-neutral-900">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32">

        {/* Left: bio */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
        >
          <p className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-10">About</p>
          <h2 className="text-2xl font-semibold text-white leading-snug tracking-tight mb-6">
            Engineering systems that scale,<br />
            interfaces that last.
          </h2>
          <p className="text-neutral-400 leading-relaxed text-[15px] mb-4">
            I'm a Senior Software Engineer based in Malaysia with over 8 years of experience
            building production systems across fintech, SaaS, and enterprise domains.
            I specialise in backend architecture, distributed systems, and full-stack development —
            from database schema design to pixel-perfect UIs.
          </p>
          <p className="text-neutral-400 leading-relaxed text-[15px]">
            I've worked with early-stage startups and Fortune 500 teams, helping ship products
            that handle millions of users with zero compromise on reliability or performance.
          </p>
        </motion.div>

        {/* Right: stack */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
        >
          <p className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-10">Stack</p>
          <div className="flex flex-wrap gap-2">
            {TECH.map((tech) => (
              <span
                key={tech}
                className="px-3 py-1.5 text-[13px] text-neutral-400 border border-neutral-800 rounded-md hover:border-neutral-600 hover:text-neutral-200 transition-colors duration-200 cursor-default"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Metrics row */}
          <div className="mt-14 grid grid-cols-3 gap-4 pt-10 border-t border-neutral-900">
            {[
              { value: '8+', label: 'Years' },
              { value: '50+', label: 'Projects' },
              { value: '∞', label: 'Uptime focus' },
            ].map((m) => (
              <div key={m.label}>
                <div className="text-2xl font-semibold text-white tabular-nums">{m.value}</div>
                <div className="text-xs text-neutral-600 mt-1">{m.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}