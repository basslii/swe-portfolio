"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import Image from "next/image"

const projects = [
  {
    id: 1,
    name: "Luminary",
    category: "SaaS Dashboard Redesign",
    description:
      "Redesigned the entire analytics platform for 80k+ users. Reduced task completion time by 40% and drove a 34% uplift in upsell revenue.",
    image: "photo-1551288049-bebda4e38f71",
    tags: ["UI/UX", "Design System", "Research"],
    accent: "#6366f1",
    span: "lg:col-span-2",
  },
  {
    id: 2,
    name: "Orbit",
    category: "Mobile Banking App",
    description:
      "End-to-end design for a fintech startup serving 200k+ customers. User drop-off fell 60%, NPS jumped 40 points post-launch.",
    image: "photo-1512941937669-90a1b58e7e9c",
    tags: ["Mobile", "FinTech", "UX Research"],
    accent: "#8b5cf6",
    span: "",
  },
  {
    id: 3,
    name: "Velo",
    category: "E-Commerce Brand Identity",
    description:
      "Full brand identity and digital storefront for a D2C lifestyle brand. Conversion rate increased 28% within 60 days of launch.",
    image: "photo-1441986300917-64674bd600d8",
    tags: ["Branding", "Web Design", "Motion"],
    accent: "#a855f7",
    span: "",
  },
  {
    id: 4,
    name: "Strata",
    category: "Design System",
    description:
      "Built a 300+ component design system adopted by 12 product teams across a Fortune 500 enterprise.",
    image: "photo-1561070791-2526d30994b5",
    tags: ["Design Systems", "Tokens", "Figma"],
    accent: "#6366f1",
    span: "",
  },
  {
    id: 5,
    name: "Haze",
    category: "Lifestyle Brand Campaign",
    description:
      "Creative direction and digital campaign assets for a luxury wellness brand. Campaign reached 4M impressions in its first week.",
    image: "photo-1483985988355-763728e1935b",
    tags: ["Creative Direction", "Art Direction", "Campaign"],
    accent: "#ec4899",
    span: "",
  },
  {
    id: 6,
    name: "Novu",
    category: "AI Writing Tool",
    description:
      "Designed the product interface for an AI-powered writing assistant from zero to Series A. 50k sign-ups in first month.",
    image: "photo-1526374965328-7f61d4dc18c5",
    tags: ["AI", "Product Design", "0→1"],
    accent: "#06b6d4",
    span: "",
  },
]

export default function Work() {
  return (
    <section id="work" className="py-32 px-6 bg-[#080808]">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="mb-16"
        >
          <span className="text-xs font-medium text-indigo-400 uppercase tracking-[0.2em]">
            Selected Work
          </span>
          <h2 className="mt-3 text-5xl md:text-6xl font-bold text-white tracking-tight">
            Case Studies
          </h2>
          <p className="mt-4 text-zinc-500 max-w-lg">
            A curated selection of projects spanning product design, brand identity, and design systems.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.08 }}
              className={project.span}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project }: { project: (typeof projects)[0] }) {
  return (
    <div className="group relative overflow-hidden rounded-2xl bg-zinc-900/60 border border-white/6 h-[340px] cursor-pointer hover:border-white/15 transition-all duration-500">
      {/* Image */}
      <Image
        src={`https://images.unsplash.com/${project.image}?w=900&q=80&auto=format&fit=crop`}
        alt={project.name}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-40"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 p-6 flex flex-col justify-end">
        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-3 translate-y-2 group-hover:translate-y-0 transition-transform duration-400 opacity-0 group-hover:opacity-100">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] px-2 py-0.5 rounded-full border border-white/15 text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Category */}
        <span className="text-xs font-medium uppercase tracking-widest mb-1.5" style={{ color: project.accent }}>
          {project.category}
        </span>

        {/* Name */}
        <div className="flex items-end justify-between">
          <h3 className="text-2xl font-bold text-white">{project.name}</h3>
          <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 -translate-y-1 group-hover:translate-y-0">
            <ArrowUpRight size={14} className="text-white" />
          </div>
        </div>

        {/* Description */}
        <p className="mt-2 text-sm text-zinc-400 leading-relaxed opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-400">
          {project.description}
        </p>
      </div>
    </div>
  )
}
