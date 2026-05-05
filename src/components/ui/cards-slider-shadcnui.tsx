'use client';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ease = [0.16, 1, 0.3, 1] as const;

interface Project {
  num: string;
  title: string;
  category: string;
  description: string;
  stack: string[];
  year: string;
}

const PROJECTS: Project[] = [
  {
    num: '01',
    title: 'RiskOps AI',
    category: 'Enterprise',
    description:
      'Enterprise risk intelligence platform with real-time dashboards, AI-powered pattern detection, and board-ready reporting for Fortune 500 companies.',
    stack: ['TypeScript', 'React', 'Python', 'FastAPI', 'AWS'],
    year: '2025',
  },
  {
    num: '02',
    title: 'Payment Gateway',
    category: 'FinTech',
    description:
      'High-throughput payment processing service handling 10k+ TPS with PCI-DSS compliance, idempotency guarantees, and distributed tracing.',
    stack: ['Java', 'Spring Boot', 'PostgreSQL', 'Kafka', 'Redis'],
    year: '2024',
  },
  {
    num: '03',
    title: 'DevDash',
    category: 'Developer Tools',
    description:
      'Developer analytics dashboard tracking code quality, deployment frequency, and team velocity across 50+ repositories in real time.',
    stack: ['TypeScript', 'Next.js', 'Node.js', 'ClickHouse'],
    year: '2024',
  },
  {
    num: '04',
    title: 'CloudMesh',
    category: 'Infrastructure',
    description:
      'Infrastructure management platform automating multi-cloud deployments with Terraform, GitOps workflows, and cost optimisation.',
    stack: ['Go', 'Terraform', 'Kubernetes', 'GCP', 'AWS'],
    year: '2024',
  },
  {
    num: '05',
    title: 'Commerce Engine',
    category: 'E-Commerce',
    description:
      'Headless e-commerce platform with real-time inventory sync, ML recommendation engine, and 99.9% uptime serving 2M+ daily active users.',
    stack: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Redis'],
    year: '2023',
  },
];

export function CardsSlider() {
  return (
    <section id="work" className="py-32 px-6 max-w-7xl mx-auto border-t border-neutral-900">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
        className="text-xs font-mono text-neutral-500 tracking-widest uppercase mb-14"
      >
        Selected Work
      </motion.p>

      <div>
        {PROJECTS.map((project, i) => (
          <motion.div
            key={project.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.07, ease }}
            className="group grid grid-cols-[2.5rem_1fr_auto] gap-6 items-start py-8 border-b border-neutral-900 hover:bg-neutral-900/20 -mx-4 px-4 rounded-lg transition-colors duration-200 cursor-pointer"
          >
            {/* Number */}
            <span className="text-xs font-mono text-neutral-700 mt-1.5 select-none">{project.num}</span>

            {/* Content */}
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-2">
                <h3 className="text-lg font-semibold text-white leading-tight group-hover:text-neutral-200 transition-colors duration-200">
                  {project.title}
                </h3>
                <span className="text-[11px] text-neutral-500 border border-neutral-800 px-2 py-0.5 rounded font-mono">
                  {project.category}
                </span>
              </div>
              <p className="text-[14px] text-neutral-500 leading-relaxed max-w-2xl mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-3">
                {project.stack.map((tech) => (
                  <span key={tech} className="text-[12px] font-mono text-neutral-600">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Year + arrow */}
            <div className="flex items-center gap-3 mt-1.5 shrink-0">
              <span className="text-xs font-mono text-neutral-700">{project.year}</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-700 group-hover:text-neutral-300 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
