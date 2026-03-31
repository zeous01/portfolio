import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

// ── Static mock data (swap with DB/API call later) ────────────────────────────
const ABOUT = {
  full_name: "Ali Hassan",
  title: "Full-Stack Developer",
  bio: `I'm a passionate full-stack developer based in Karachi, Pakistan. I specialize in building fast, scalable, and beautiful web applications using modern technologies like Next.js, TypeScript, and PostgreSQL.

I started my journey in tech 2 years ago and haven't looked back since. I love the intersection of clean code and great design — where performance meets aesthetics.

When I'm not coding, you'll find me exploring new tech, contributing to open source, or brewing the perfect cup of coffee ☕.`,
  experience_years: 2,
  location: "Karachi, PK",
  email: "ali@example.com",
  phone_1: "+92 300 0000000",
  github_url: "https://github.com",
  linkedin_url: "https://linkedin.com",
  resume_url: "#",
  profile_image_url: "",
};

const EXPERIENCE = [
  {
    role: "Full-Stack Developer",
    company: "Freelance",
    period: "2023 — Present",
    desc: "Building full-stack web apps for clients worldwide. Next.js, Node.js, PostgreSQL.",
  },
  {
    role: "Frontend Developer",
    company: "Some Startup",
    period: "2022 — 2023",
    desc: "Built responsive UIs with React and Tailwind CSS. Improved performance by 40%.",
  },
];

const STATS = [
  { label: "Years Experience", value: "2+" },
  { label: "Projects Shipped", value: "15+" },
  { label: "Happy Clients", value: "10+" },
  { label: "Cups of Coffee", value: "∞" },
];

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
function GlassCard({
  children,
  className = "",
  hover = false,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={`
        rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-xl
        shadow-[0_8px_32px_rgba(0,0,0,0.4)]
        ${hover ? "transition-all duration-300 hover:bg-white/[0.07] hover:border-white/20 hover:-translate-y-1" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#060612] text-white font-sans overflow-x-hidden">
      {/* Ambient glow */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-900/30 via-transparent to-violet-900/20 pointer-events-none z-0" />

      <Navbar />

      {/* ── Hero Banner ── */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <Orb className="w-[500px] h-[500px] bg-indigo-600" style={{ top: "-200px", left: "-100px" }} />
        <Orb className="w-[400px] h-[400px] bg-violet-600" style={{ top: "0", right: "-100px" }} />

        {/* grid bg */}
        <div
          className="absolute inset-0 opacity-[0.025] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.5) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.5) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-10">
          {/* Avatar */}
          <GlassCard className="w-44 h-44 flex-shrink-0 flex items-center justify-center text-7xl">
            👨‍💻
          </GlassCard>

          {/* Info */}
          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-indigo-400/30 bg-indigo-500/10 text-indigo-300 text-xs mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Open to opportunities
            </div>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-none mb-3">
              <span className="text-white">{ABOUT.full_name.split(" ")[0]} </span>
              <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
                {ABOUT.full_name.split(" ")[1]}
              </span>
            </h1>
            <p className="text-white/50 text-lg mb-6">{ABOUT.title}</p>

            {/* Meta */}
            <div className="flex flex-wrap gap-4 justify-center md:justify-start mb-8 text-sm text-white/40">
              <span className="flex items-center gap-1.5">📍 {ABOUT.location}</span>
              <span className="flex items-center gap-1.5">📧 {ABOUT.email}</span>
              <span className="flex items-center gap-1.5">📞 {ABOUT.phone_1}</span>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <a
                href={ABOUT.resume_url}
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white text-sm font-semibold hover:shadow-[0_0_24px_rgba(99,102,241,0.5)] transition-all duration-300 hover:scale-105"
              >
                Download Resume ↓
              </a>
              <a
                href={ABOUT.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-white/70 text-sm font-semibold hover:bg-white/10 transition-all duration-300"
              >
                GitHub →
              </a>
              <a
                href={ABOUT.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl border border-white/10 bg-white/5 text-white/70 text-sm font-semibold hover:bg-white/10 transition-all duration-300"
              >
                LinkedIn →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="px-6 py-10 max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((stat) => (
            <GlassCard key={stat.label} className="p-6 text-center">
              <div className="text-4xl font-black bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* ── Bio ── */}
      <section className="px-6 py-10 max-w-5xl mx-auto">
        <GlassCard className="p-8 md:p-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1 h-8 rounded-full bg-gradient-to-b from-indigo-400 to-violet-400" />
            <h2 className="text-2xl font-bold text-white">Who I Am</h2>
          </div>
          <div className="space-y-4">
            {ABOUT.bio.split("\n\n").map((para, i) => (
              <p key={i} className="text-white/60 leading-relaxed text-[15px]">
                {para}
              </p>
            ))}
          </div>
        </GlassCard>
      </section>

      {/* ── Experience ── */}
      <section className="px-6 py-10 max-w-5xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 rounded-full bg-gradient-to-b from-indigo-400 to-violet-400" />
          <h2 className="text-2xl font-bold text-white">Experience</h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/50 to-transparent" />

          <div className="space-y-6 pl-12">
            {EXPERIENCE.map((exp, i) => (
              <GlassCard key={i} className="p-6" hover>
                <div className="absolute -left-[34px] top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-indigo-400 border-2 border-indigo-900" />
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-white font-bold text-lg">{exp.role}</h3>
                    <span className="text-indigo-300 text-sm">{exp.company}</span>
                  </div>
                  <span className="text-xs text-white/30 px-3 py-1 rounded-full border border-white/10 bg-white/5 w-fit">
                    {exp.period}
                  </span>
                </div>
                <p className="text-white/50 text-sm leading-relaxed">{exp.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA strip ── */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <GlassCard className="p-10 text-center relative overflow-hidden">
          <Orb className="w-64 h-64 bg-indigo-600" style={{ top: "-80px", right: "-80px" }} />
          <h2 className="text-3xl font-black text-white mb-3 relative z-10">
            Let's build something{" "}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              awesome
            </span>
          </h2>
          <p className="text-white/40 text-sm mb-8 relative z-10">
            Open to freelance projects, full-time roles & interesting collaborations.
          </p>
          <a
            href="/contact"
            className="relative z-10 inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-semibold hover:shadow-[0_0_30px_rgba(99,102,241,0.5)] transition-all duration-300 hover:scale-105"
          >
            Get in touch →
          </a>
        </GlassCard>
      </section>

      <Footer />
    </main>
  );
}