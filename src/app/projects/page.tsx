"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";

// ── Static mock data (swap with DB call later) ────────────────────────────────
const PROJECTS = [
  {
    id: 1,
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    description:
      "Full-stack store with cart, payments & admin dashboard. Built with Next.js + Stripe. Handles inventory, orders, and customer management.",
    image_url: "",
    live_url: "https://example.com",
    github_url: "https://github.com",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Prisma"],
    featured: true,
  },
  {
    id: 2,
    slug: "realtime-chat",
    title: "Real-time Chat App",
    description:
      "Socket.io powered chat with rooms, auth and message history persistence. Supports multiple rooms and real-time typing indicators.",
    image_url: "",
    live_url: "https://example.com",
    github_url: "https://github.com",
    tags: ["Socket.io", "Node.js", "React", "MongoDB"],
    featured: true,
  },
  {
    id: 3,
    slug: "portfolio-cms",
    title: "Portfolio CMS",
    description:
      "Headless CMS for managing portfolio content with a sleek admin panel. Built specifically for developers who want full control.",
    image_url: "",
    live_url: "https://example.com",
    github_url: "https://github.com",
    tags: ["Next.js", "Prisma", "Tailwind", "TypeScript"],
    featured: false,
  },
  {
    id: 4,
    slug: "task-manager",
    title: "Task Manager",
    description:
      "Kanban-style task manager with drag & drop, labels, due dates, and team collaboration features.",
    image_url: "",
    live_url: "https://example.com",
    github_url: "https://github.com",
    tags: ["React", "Node.js", "PostgreSQL"],
    featured: false,
  },
  {
    id: 5,
    slug: "weather-app",
    title: "Weather Dashboard",
    description:
      "Beautiful weather dashboard with 7-day forecast, location search, and interactive charts powered by OpenWeather API.",
    image_url: "",
    live_url: "https://example.com",
    github_url: "https://github.com",
    tags: ["Next.js", "Tailwind", "REST APIs"],
    featured: false,
  },
  {
    id: 6,
    slug: "url-shortener",
    title: "URL Shortener",
    description:
      "Fast URL shortener with analytics, custom slugs, QR code generation, and click tracking.",
    image_url: "",
    live_url: "https://example.com",
    github_url: "https://github.com",
    tags: ["Next.js", "PostgreSQL", "Redis"],
    featured: false,
  },
];

// collect all unique tags
const ALL_TAGS = ["All", ...Array.from(new Set(PROJECTS.flatMap((p) => p.tags)))];

const PROJECT_ICONS: Record<string, string> = {
  "ecommerce-platform": "🛒",
  "realtime-chat": "💬",
  "portfolio-cms": "🗂️",
  "task-manager": "📋",
  "weather-app": "🌤️",
  "url-shortener": "🔗",
};

// ── Orb ───────────────────────────────────────────────────────────────────────
function Orb({ className, style }: { className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`absolute rounded-full blur-3xl opacity-15 pointer-events-none ${className}`}
      style={style}
    />
  );
}

// ── Glass Card ────────────────────────────────────────────────────────────────
function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] ${className}`}
    >
      {children}
    </div>
  );
}

// ── Project Card ──────────────────────────────────────────────────────────────
function ProjectCard({ project }: { project: (typeof PROJECTS)[0] }) {
  return (
    <Link href={`/projects/${project.slug}`} className="block group">
      <GlassCard className="p-6 h-full flex flex-col gap-4 transition-all duration-300 hover:bg-white/[0.07] hover:border-white/20 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(99,102,241,0.15)]">
        {/* Image / Icon */}
        <div className="relative w-full h-44 rounded-xl bg-gradient-to-br from-indigo-500/15 to-violet-500/15 border border-white/[0.06] flex items-center justify-center text-5xl overflow-hidden">
          {project.featured && (
            <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-semibold bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 uppercase tracking-wider">
              Featured
            </span>
          )}
          {PROJECT_ICONS[project.slug] ?? "💻"}
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col gap-3">
          <h3 className="text-white font-bold text-lg group-hover:text-indigo-300 transition-colors">
            {project.title}
          </h3>
          <p className="text-white/45 text-sm leading-relaxed line-clamp-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-auto pt-2">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-full text-[11px] bg-indigo-500/10 border border-indigo-400/20 text-indigo-300"
              >
                {tag}
              </span>
            ))}
            {project.tags.length > 3 && (
              <span className="px-2.5 py-1 rounded-full text-[11px] bg-white/5 border border-white/10 text-white/30">
                +{project.tags.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="flex gap-3 pt-2 border-t border-white/[0.06]">
          <Link
            href={project.live_url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 text-center py-2 rounded-lg bg-indigo-500/15 border border-indigo-400/20 text-indigo-300 text-xs font-medium hover:bg-indigo-500/25 transition-colors"
          />
            Live →
          <Link
            href={project.github_url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 text-center py-2 rounded-lg bg-white/[0.04] border border-white/10 text-white/50 text-xs font-medium hover:bg-white/10 transition-colors"
          />
            GitHub
        </div>
      </GlassCard>
    </Link>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function ProjectsPage() {
  const [activeTag, setActiveTag] = useState("All");
  const [search, setSearch] = useState("");

  const filtered = PROJECTS.filter((p) => {
    const matchesTag = activeTag === "All" || p.tags.includes(activeTag);
    const matchesSearch =
      search === "" ||
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <main className="min-h-screen bg-[#060612] text-white font-sans overflow-x-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-900/30 via-transparent to-violet-900/20 pointer-events-none z-0" />

      <Navbar />

      {/* ── Header ── */}
      <section className="relative pt-32 pb-16 px-6 text-center overflow-hidden">
        <Orb className="w-[500px] h-[500px] bg-indigo-600" style={{ top: "-200px", left: "-100px" }} />
        <Orb className="w-[350px] h-[350px] bg-violet-600" style={{ top: "0", right: "-100px" }} />
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div className="relative z-10 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 text-indigo-300 text-xs mb-6">
            🚀 {PROJECTS.length} projects shipped
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-none mb-4">
            My{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h1>
          <p className="text-white/40 text-lg">
            Stuff I've built — from side projects to production apps 🔥
          </p>
        </div>
      </section>

      {/* ── Filters ── */}
      <section className="px-6 pb-8 max-w-6xl mx-auto">
        {/* Search */}
        <div className="relative mb-6 max-w-md mx-auto">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30 text-sm">🔍</span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-white/10 bg-white/[0.04] backdrop-blur-sm text-white/80 placeholder-white/20 text-sm outline-none focus:border-indigo-400/50 focus:bg-white/[0.07] transition-all"
          />
        </div>

        {/* Tag filters */}
        <div className="flex flex-wrap gap-2 justify-center">
          {ALL_TAGS.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 ${
                activeTag === tag
                  ? "bg-indigo-500 border border-indigo-400 text-white shadow-[0_0_16px_rgba(99,102,241,0.4)]"
                  : "bg-white/[0.04] border border-white/10 text-white/50 hover:bg-white/[0.08] hover:text-white/80"
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="px-6 pb-24 max-w-6xl mx-auto">
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-white/30">
            <p className="text-4xl mb-4">🤷</p>
            <p className="text-lg">No projects found</p>
            <button
              onClick={() => { setActiveTag("All"); setSearch(""); }}
              className="mt-4 px-4 py-2 rounded-xl border border-white/10 bg-white/5 text-white/50 text-sm hover:bg-white/10 transition-all"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}