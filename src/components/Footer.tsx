"use client";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20 px-6 py-12 text-center text-white/40 text-sm mt-12">
      <div className="max-w-6xl mx-auto">
        <p className="font-medium text-white/60 mb-2">Built with Next.js, Prisma & way too much ☕</p>
        <p>© {new Date().getFullYear()} Ali Hassan. All rights reserved.</p>
      </div>
    </footer>
  );
}
