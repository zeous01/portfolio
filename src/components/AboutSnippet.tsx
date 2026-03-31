"use client";

import { GlassCard } from "./ui/GlassCard";
import Link from "next/link";
import { motion } from "framer-motion";

const ABOUT_SNIPPET = {
  short_bio:
    "Hey! I'm a passionate developer from Pakistan. I love turning complex problems into elegant digital solutions. Next.js, TypeScript, and good coffee are my best friends.",
  experience_years: 2,
  location: "Karachi, PK",
  href: "/about",
};

export function AboutSnippet() {
  return (
    <section className="relative px-6 py-24 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row gap-8 items-center">
        {/* Avatar placeholder */}
        <GlassCard className="flex-shrink-0 w-48 h-48 flex items-center justify-center text-7xl" hover={false}>
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            👨‍💻
          </motion.div>
        </GlassCard>

        <GlassCard className="flex-1 p-8" hover={false} delay={0.2}>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-1 h-8 rounded-full bg-gradient-to-b from-indigo-400 to-violet-400" />
            <h2 className="text-3xl font-bold text-white tracking-tight">About Me</h2>
          </div>
          <p className="text-white/70 text-lg leading-relaxed mb-8">
            {ABOUT_SNIPPET.short_bio}
          </p>
          <div className="flex flex-wrap gap-6 mb-8">
            <div className="flex items-center gap-2 text-sm text-white/50 bg-white/5 px-4 py-2 rounded-full border border-white/5">
              <span>📍</span>
              <span>{ABOUT_SNIPPET.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-white/50 bg-white/5 px-4 py-2 rounded-full border border-white/5">
              <span>💼</span>
              <span>{ABOUT_SNIPPET.experience_years}+ years experience</span>
            </div>
          </div>
          <Link
            href={ABOUT_SNIPPET.href}
            className="group inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 font-medium transition-colors"
          >
            Read more about me 
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </GlassCard>
      </div>
    </section>
  );
}
