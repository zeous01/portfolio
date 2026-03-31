"use client";

import { GlassCard } from "./ui/GlassCard";
import Link from "next/link";
import { motion } from "framer-motion";

const PROJECTS = [
  {
    id: 1,
    title: "E-Commerce Platform",
    description:
      "Full-stack store with cart, payments & admin dashboard. Built with Next.js + Stripe.",
    image_url: "",
    live_url: "#",
    github_url: "#",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
  },
  {
    id: 2,
    title: "Real-time Chat App",
    description:
      "Socket.io powered chat with rooms, auth and message history persistence.",
    image_url: "",
    live_url: "#",
    github_url: "#",
    tags: ["Socket.io", "Node.js", "React"],
  },
  {
    id: 3,
    title: "Portfolio CMS",
    description:
      "Headless CMS for managing portfolio content with a sleek admin panel.",
    image_url: "",
    live_url: "#",
    github_url: "#",
    tags: ["Next.js", "Prisma", "Tailwind"],
  },
];

export function ProjectsSection() {
  return (
    <section className="px-6 py-24 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Featured Projects</h2>
        <p className="text-white/50 text-lg">Kuch cheezein jo maine banai hain 🔥</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, i) => (
          <GlassCard key={project.id} delay={i * 0.1} className="p-6 flex flex-col gap-5">
            {/* Image placeholder */}
            <div className="w-full h-48 rounded-xl bg-gradient-to-br from-indigo-500/10 to-violet-500/10 border border-white/5 flex items-center justify-center text-5xl">
              🖥️
            </div>
            <div>
              <h3 className="text-white font-bold text-xl mb-2 tracking-tight">{project.title}</h3>
              <p className="text-white/60 text-sm leading-relaxed">{project.description}</p>
            </div>
            <div className="flex flex-wrap gap-2 mt-2">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500/10 border border-indigo-400/20 text-indigo-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex gap-3 mt-auto pt-4 border-t border-white/5">
              <Link
                href={project.live_url}
                className="flex-1 text-center py-2.5 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-medium text-sm transition-colors"
              >
                Live Demo
              </Link>
              <Link
                href={project.github_url}
                className="flex-1 text-center py-2.5 rounded-lg bg-white/5 border border-white/10 text-white/80 font-medium text-sm hover:bg-white/10 hover:text-white transition-colors"
              >
                GitHub
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="text-center mt-16"
      >
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-indigo-400/30 bg-indigo-500/10 text-indigo-300 hover:bg-indigo-500/20 hover:text-indigo-200 transition-all duration-300 font-semibold"
        >
          View all projects 
          <span className="group-hover:translate-x-1 transition-transform">→</span>
        </Link>
      </motion.div>
    </section>
  );
}
