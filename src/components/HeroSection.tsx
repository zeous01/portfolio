"use client";

import { motion } from "framer-motion";
import { Orb } from "./ui/Orb";
import { Typewriter } from "./ui/Typewriter";
import Link from "next/link";

const HERO = {
  name: "Ali Hassan",
  title: "Full-Stack Developer",
  tagline: "I build things for the web — fast, clean & scalable.",
  cta_primary: { label: "View Projects", href: "/projects" },
  cta_secondary: { label: "Contact Me", href: "/contact" },
};

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      {/* Background orbs */}
      <Orb
        className="w-[600px] h-[600px] bg-indigo-600 -top-40 -left-40"
        style={{ animationDelay: "0s" }}
      />
      <Orb className="w-[500px] h-[500px] bg-violet-600 top-1/3 -right-32" />
      <Orb className="w-[300px] h-[300px] bg-cyan-500 bottom-20 left-1/4" />

      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 text-center max-w-4xl mx-auto mt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 text-indigo-300 text-sm mb-8 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          Available for work
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-6xl md:text-8xl font-black tracking-tight mb-4 leading-none"
        >
          <span className="text-white">{HERO.name.split(" ")[0]} </span>
          <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
            {HERO.name.split(" ")[1]}
          </span>
        </motion.h1>

        {/* Typewriter title */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-2xl md:text-3xl text-white/70 font-light mb-6 h-10"
        >
          <Typewriter
            texts={[
              "Full-Stack Developer",
              "Next.js Enthusiast",
              "Problem Solver",
              "Open Source Lover",
            ]}
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="text-white/50 text-lg max-w-xl mx-auto mb-12 leading-relaxed"
        >
          {HERO.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href={HERO.cta_primary.href}
            className="group px-8 py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-semibold shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 hover:scale-105"
          >
            {HERO.cta_primary.label}
            <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">
              →
            </span>
          </Link>
          <Link
            href={HERO.cta_secondary.href}
            className="px-8 py-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm text-white/80 font-semibold hover:bg-white/10 hover:border-white/20 transition-all duration-300 hover:scale-105"
          >
            {HERO.cta_secondary.label}
          </Link>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="mt-20 flex flex-col items-center gap-2 text-white/40 text-sm animate-bounce cursor-default"
        >
          <span>scroll</span>
          <span>↓</span>
        </motion.div>
      </div>
    </section>
  );
}
