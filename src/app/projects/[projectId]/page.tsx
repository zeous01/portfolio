import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import Link from "next/link";
import { notFound } from "next/navigation";

// ── Static mock data (swap with DB/Prisma call later) ─────────────────────────
const PROJECTS = [
  {
    id: 1,
    slug: "ecommerce-platform",
    title: "E-Commerce Platform",
    description:
      "Full-stack store with cart, payments & admin dashboard. Built with Next.js + Stripe. Handles inventory, orders, and customer management.",
    long_description: `This project started as a freelance gig and turned into a full-featured e-commerce solution. The goal was to build something scalable, fast, and easy to manage.

The frontend is built with Next.js 14 App Router, using Server Components for catalog pages (fast, SEO-friendly) and Client Components for the cart and checkout flow.

On the backend, all business logic lives in Next.js API routes + Prisma ORM. Stripe handles payments with webhook support for order confirmation, refunds, and subscription billing.

The admin dashboard lets the client manage products, inventory, orders, and customers — all in one place. Role-based auth ensures only admins can access sensitive routes.`,
    image_url: "",
    live_url: "https://example.com",
    github_url: "https://github.com",
    tags: ["Next.js", "Stripe", "PostgreSQL", "Prisma", "TypeScript", "Tailwind CSS"],
    featured: true,
    created_at: "2024-11-01",
    highlights: [
      "Server-side rendered catalog pages for SEO",
      "Stripe Webhooks for real-time order processing",
      "Role-based admin dashboard",
      "Inventory management system",
      "Mobile-first responsive design",
    ],
  },
  {
    id: 2,
    slug: "realtime-chat",
    title: "Real-time Chat App",
    description:
      "Socket.io powered chat with rooms, auth and message history persistence.",
    long_description: `A real-time messaging application built to explore the limits of WebSocket communication at scale.

Users can create rooms, invite others, and chat in real-time. Typing indicators, read receipts, and online presence are all handled via Socket.io events.

Message history is persisted in MongoDB so users can catch up on missed messages. Authentication is handled with JWT stored in httpOnly cookies.

The UI is built with React and Tailwind, optimized for both desktop and mobile.`,
    image_url: "",
    live_url: "https://example.com",
    github_url: "https://github.com",
    tags: ["Socket.io", "Node.js", "React", "MongoDB", "JWT"],
    featured: true,
    created_at: "2024-08-15",
    highlights: [
      "Real-time messaging with Socket.io",
      "Typing indicators & read receipts",
      "Persistent message history",
      "JWT authentication",
      "Multiple chat rooms support",
    ],
  },
  {
    id: 3,
    slug: "portfolio-cms",
    title: "Portfolio CMS",
    description: "Headless CMS for managing portfolio content with a sleek admin panel.",
    long_description: `A custom-built CMS designed specifically for developer portfolios. No bloated WordPress, no complex setup — just a clean admin panel connected to your own database.

Manage projects, skills, about info, and messages all from one dashboard. Built with Next.js App Router and Prisma ORM on top of PostgreSQL.

The public portfolio pages are statically generated at build time and revalidated on-demand when content changes — best of both worlds.`,
    image_url: "",
    live_url: "https://example.com",
    github_url: "https://github.com",
    tags: ["Next.js", "Prisma", "Tailwind", "TypeScript", "PostgreSQL"],
    featured: false,
    created_at: "2024-06-10",
    highlights: [
      "Custom admin panel for content management",
      "ISR (Incremental Static Regeneration)",
      "Prisma ORM with PostgreSQL",
      "Role-based authentication",
      "Image upload with optimization",
    ],
  },
  {
    id: 4,
    slug: "task-manager",
    title: "Task Manager",
    description: "Kanban-style task manager with drag & drop, labels, due dates, and team collaboration.",
    long_description: `A productivity tool inspired by Trello and Linear. Built for small teams who need simple task tracking without the enterprise bloat.

Drag and drop is handled with @dnd-kit. Tasks support labels, due dates, priority levels, and assignees. Real-time updates keep the board in sync across team members.`,
    image_url: "",
    live_url: "https://example.com",
    github_url: "https://github.com",
    tags: ["React", "Node.js", "PostgreSQL", "@dnd-kit"],
    featured: false,
    created_at: "2024-04-20",
    highlights: [
      "Drag & drop kanban board",
      "Real-time collaboration",
      "Labels, due dates & priorities",
      "Team member assignment",
    ],
  },
  {
    id: 5,
    slug: "weather-app",
    title: "Weather Dashboard",
    description: "Beautiful weather dashboard with 7-day forecast, location search, and interactive charts.",
    long_description: `A clean, beautiful weather dashboard that pulls data from the OpenWeather API. Supports location search, geolocation, and displays hourly + 7-day forecasts.

Interactive charts built with Recharts show temperature trends throughout the day. The UI adapts its color scheme based on current weather conditions.`,
    image_url: "",
    live_url: "https://example.com",
    github_url: "https://github.com",
    tags: ["Next.js", "Tailwind", "REST APIs", "Recharts"],
    featured: false,
    created_at: "2024-02-14",
    highlights: [
      "7-day weather forecast",
      "Geolocation support",
      "Interactive temperature charts",
      "Dynamic UI based on weather conditions",
    ],
  },
  {
    id: 6,
    slug: "url-shortener",
    title: "URL Shortener",
    description: "Fast URL shortener with analytics, custom slugs, QR code generation, and click tracking.",
    long_description: `A production-ready URL shortener with analytics built in. Users can create short links with custom slugs, track clicks, and generate QR codes.

Built with Next.js API routes and PostgreSQL. Redis is used for caching popular short links to keep redirects blazing fast. Analytics dashboard shows click history, referrers, and geographic data.`,
    image_url: "",
    live_url: "https://example.com",
    github_url: "https://github.com",
    tags: ["Next.js", "PostgreSQL", "Redis", "TypeScript"],
    featured: false,
    created_at: "2024-01-05",
    highlights: [
      "Custom slug support",
      "Redis caching for fast redirects",
      "Click analytics & tracking",
      "QR code generation",
      "Geographic click data",
    ],
  },
];

const PROJECT_ICONS: Record<string, string> = {
  "ecommerce-platform": "🛒",
  "realtime-chat": "💬",
  "portfolio-cms": "🗂️",
  "task-manager": "📋",
  "weather-app": "🌤️",
  "url-shortener": "🔗",
};

// ── Types ─────────────────────────────────────────────────────────────────────
type Props = {
  params: Promise<{ projectId: string }>;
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

// ── Page ──────────────────────────────────────────────────────────────────────
export default async function ProjectDetailPage({ params }: Props) {
  const { projectId } = await params;
  const project = PROJECTS.find((p) => p.slug === projectId);

  if (!project) notFound();

  const related = PROJECTS.filter((p) => p.slug !== project.slug)
    .filter((p) => p.tags.some((t) => project.tags.includes(t)))
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-[#060612] text-white font-sans overflow-x-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-900/30 via-transparent to-violet-900/20 pointer-events-none z-0" />

      <Navbar />

      {/* ── Hero ── */}
      <section className="relative pt-32 pb-16 px-6 overflow-hidden">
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

        <div className="relative z-10 max-w-5xl mx-auto">
          {/* Back */}
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-white/40 text-sm hover:text-white/70 transition-colors mb-8 group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            All Projects
          </Link>

          <div className="flex flex-col md:flex-row gap-8 items-start">
            {/* Icon */}
            <GlassCard className="w-28 h-28 flex-shrink-0 flex items-center justify-center text-5xl">
              {PROJECT_ICONS[project.slug] ?? "💻"}
            </GlassCard>

            {/* Info */}
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                {project.featured && (
                  <span className="px-3 py-1 rounded-full text-xs bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 uppercase tracking-wider font-semibold">
                    Featured
                  </span>
                )}
                <span className="text-white/25 text-xs">
                  {new Date(project.created_at).toLocaleDateString("en-US", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>

              <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4 leading-tight">
                {project.title}
              </h1>
              <p className="text-white/50 text-lg leading-relaxed mb-6">{project.description}</p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-full text-xs bg-indigo-500/10 border border-indigo-400/20 text-indigo-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <a
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-sm font-semibold hover:shadow-[0_0_24px_rgba(99,102,241,0.5)] transition-all duration-300 hover:scale-105"
                >
                  Live Demo →
                </a>
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-white/70 text-sm font-semibold hover:bg-white/10 transition-all duration-300"
                >
                  View Code
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Project Image ── */}
      <section className="px-6 pb-10 max-w-5xl mx-auto">
        <GlassCard className="w-full h-72 md:h-96 flex items-center justify-center text-8xl">
          {PROJECT_ICONS[project.slug] ?? "💻"}
        </GlassCard>
      </section>

      {/* ── Content Grid ── */}
      <section className="px-6 pb-16 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">

        {/* Long description */}
        <GlassCard className="md:col-span-2 p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-7 rounded-full bg-gradient-to-b from-indigo-400 to-violet-400" />
            <h2 className="text-xl font-bold text-white">About This Project</h2>
          </div>
          <div className="space-y-4">
            {project.long_description.split("\n\n").map((para, i) => (
              <p key={i} className="text-white/55 text-sm leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        </GlassCard>

        {/* Highlights */}
        <GlassCard className="p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-7 rounded-full bg-gradient-to-b from-indigo-400 to-violet-400" />
            <h2 className="text-xl font-bold text-white">Highlights</h2>
          </div>
          <ul className="space-y-3">
            {project.highlights.map((h, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-white/55 leading-relaxed">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center flex-shrink-0 text-indigo-400 text-xs">
                  ✓
                </span>
                {h}
              </li>
            ))}
          </ul>
        </GlassCard>
      </section>

      {/* ── Related Projects ── */}
      {related.length > 0 && (
        <section className="px-6 pb-24 max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-7 rounded-full bg-gradient-to-b from-indigo-400 to-violet-400" />
            <h2 className="text-xl font-bold text-white">Related Projects</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((p) => (
              <Link key={p.id} href={`/projects/${p.slug}`} className="block group">
                <GlassCard className="p-5 h-full transition-all duration-300 hover:bg-white/[0.07] hover:border-white/20 hover:-translate-y-1">
                  <div className="text-3xl mb-3">{PROJECT_ICONS[p.slug] ?? "💻"}</div>
                  <h3 className="text-white font-bold text-base mb-2 group-hover:text-indigo-300 transition-colors">
                    {p.title}
                  </h3>
                  <p className="text-white/40 text-xs leading-relaxed line-clamp-2">{p.description}</p>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {p.tags.slice(0, 2).map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-full text-[10px] bg-indigo-500/10 border border-indigo-400/20 text-indigo-300">
                        {t}
                      </span>
                    ))}
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}

// ── Static params for SSG ─────────────────────────────────────────────────────
export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ projectId: p.slug }));
}

export async function generateMetadata({ params }: Props) {
  const { projectId } = await params;
  const project = PROJECTS.find((p) => p.slug === projectId);
  if (!project) return {};
  return {
    title: `${project.title} — Ali Hassan`,
    description: project.description,
  };
}