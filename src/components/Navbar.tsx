"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#060612]/80 backdrop-blur-xl border-b border-white/10 py-3"
          : "py-6"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl tracking-tight">
          <span className="text-indigo-400">&lt;</span>
          AH
          <span className="text-indigo-400">/&gt;</span>
        </Link>
        <div className="hidden md:flex items-center gap-8 text-sm text-white/60 font-medium">
          {["Home", "About", "Projects", "Contact"].map((l) => (
            <Link
              key={l}
              href={l === "Home" ? "/home" : `/${l.toLowerCase()}`}
              className="hover:text-white transition-colors duration-200 hover:text-indigo-300"
            >
              {l}
            </Link>
          ))}
        </div>
        <Link
          href="/admin/login"
          className="text-xs font-semibold px-4 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-indigo-500/20 hover:border-indigo-400/50 transition-all duration-200 text-white hover:text-white"
        >
          Admin
        </Link>
      </div>
    </motion.nav>
  );
}
