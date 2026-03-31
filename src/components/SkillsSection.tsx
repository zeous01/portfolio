"use client";

import { GlassCard } from "./ui/GlassCard";

const SKILLS = [
  { name: "Next.js", icon: "⚡" },
  { name: "TypeScript", icon: "🔷" },
  { name: "React", icon: "⚛️" },
  { name: "Node.js", icon: "🟢" },
  { name: "PostgreSQL", icon: "🐘" },
  { name: "Prisma", icon: "🔺" },
  { name: "Tailwind CSS", icon: "🎨" },
  { name: "Docker", icon: "🐳" },
  { name: "Git", icon: "🌿" },
  { name: "REST APIs", icon: "🔗" },
];

export function SkillsSection() {
  return (
    <section className="px-6 py-24 max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-black text-white mb-4 tracking-tight">Tech Stack</h2>
        <p className="text-white/50 text-lg">Tools I use to build stuff that actually works</p>
      </div>
      <div className="flex flex-wrap gap-4 justify-center max-w-4xl mx-auto">
        {SKILLS.map((skill, i) => (
          <GlassCard
            key={skill.name}
            delay={i * 0.05}
            className="px-6 py-4 flex items-center gap-3 cursor-default"
          >
            <span className="text-2xl">{skill.icon}</span>
            <span className="text-white/90 font-medium">{skill.name}</span>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
