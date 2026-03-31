"use client";

import React from "react";
import { motion } from "framer-motion";

export function GlassCard({
  children,
  className = "",
  hover = true,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: delay }}
      className={`
        relative rounded-2xl border border-white/10
        bg-white/5 backdrop-blur-xl
        shadow-[0_8px_32px_rgba(0,0,0,0.4)]
        ${
          hover
            ? "transition-all duration-300 hover:bg-white/10 hover:border-white/20 hover:shadow-[0_12px_40px_rgba(99,102,241,0.2)] hover:-translate-y-1"
            : ""
        }
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
