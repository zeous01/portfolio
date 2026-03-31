"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

// ── Static contact info (swap with DB/about table later) ─────────────────────
const CONTACT_INFO = {
  email: "ali@example.com",
  phone_1: "+92 300 0000000",
  phone_2: "+92 321 0000000",
  location: "Karachi, PK",
  github_url: "https://github.com",
  linkedin_url: "https://linkedin.com",
  response_time: "Usually within 24 hours",
};

// ── Types ─────────────────────────────────────────────────────────────────────
type FormState = {
  name: string;
  email: string;
  message: string;
};

type Status = "idle" | "loading" | "success" | "error";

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

// ── Contact Info Item ─────────────────────────────────────────────────────────
function InfoItem({ icon, label, value, href }: { icon: string; label: string; value: string; href?: string }) {
  const inner = (
    <div className="flex items-center gap-4 p-4 rounded-xl border border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.07] hover:border-white/[0.12] transition-all duration-200 group">
      <div className="w-10 h-10 rounded-xl bg-indigo-500/15 border border-indigo-400/20 flex items-center justify-center text-lg flex-shrink-0 group-hover:bg-indigo-500/25 transition-colors">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-white/30 uppercase tracking-wider mb-0.5">{label}</p>
        <p className="text-white/80 text-sm font-medium truncate">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block">
        {inner}
      </a>
    );
  }
  return inner;
}

// ── Contact Form ──────────────────────────────────────────────────────────────
function ContactForm() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<FormState>>({});

  const validate = () => {
    const e: Partial<FormState> = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Invalid email";
    if (!form.message.trim()) e.message = "Message is required";
    else if (form.message.trim().length < 10) e.message = "Message too short";
    return e;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      setForm({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const inputClass = (field: keyof FormState) => `
    w-full px-4 py-3 rounded-xl border bg-white/[0.04] backdrop-blur-sm
    text-white placeholder-white/20 text-sm outline-none
    transition-all duration-200
    ${errors[field]
      ? "border-red-500/50 focus:border-red-400/70 focus:bg-red-500/5"
      : "border-white/10 focus:border-indigo-400/50 focus:bg-white/[0.07]"
    }
  `;

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-green-500/15 border border-green-400/30 flex items-center justify-center text-3xl">
          ✅
        </div>
        <h3 className="text-xl font-bold text-white">Message Sent!</h3>
        <p className="text-white/40 text-sm">I'll get back to you within 24 hours.</p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-2 px-6 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white/60 text-sm hover:bg-white/10 transition-all"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label className="block text-xs text-white/40 uppercase tracking-wider mb-2">
          Your Name
        </label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Ali Hassan"
          className={inputClass("name")}
        />
        {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
      </div>

      {/* Email */}
      <div>
        <label className="block text-xs text-white/40 uppercase tracking-wider mb-2">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="ali@example.com"
          className={inputClass("email")}
        />
        {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
      </div>

      {/* Message */}
      <div>
        <label className="block text-xs text-white/40 uppercase tracking-wider mb-2">
          Message
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          placeholder="Hey! I'd love to work with you on..."
          rows={5}
          className={`${inputClass("message")} resize-none`}
        />
        {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
        <p className="mt-1.5 text-xs text-white/20 text-right">{form.message.length} chars</p>
      </div>

      {/* Error banner */}
      {status === "error" && (
        <div className="px-4 py-3 rounded-xl border border-red-500/30 bg-red-500/10 text-red-300 text-sm">
          Something went wrong. Try again later.
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 text-white font-semibold text-sm
          hover:shadow-[0_0_28px_rgba(99,102,241,0.5)] transition-all duration-300 hover:scale-[1.02]
          disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:shadow-none"
      >
        {status === "loading" ? (
          <span className="flex items-center justify-center gap-2">
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Sending...
          </span>
        ) : (
          "Send Message →"
        )}
      </button>
    </form>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────
export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#060612] text-white font-sans overflow-x-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-900/30 via-transparent to-violet-900/20 pointer-events-none z-0" />

      <Navbar />

      {/* ── Header ── */}
      <section className="relative pt-32 pb-16 px-6 text-center overflow-hidden">
        <Orb className="w-[500px] h-[500px] bg-indigo-600" style={{ top: "-200px", left: "-100px" }} />
        <Orb className="w-[400px] h-[400px] bg-violet-600" style={{ top: "0", right: "-120px" }} />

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
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            {CONTACT_INFO.response_time}
          </div>
          <h1 className="text-5xl md:text-6xl font-black tracking-tight leading-none mb-4">
            Let's{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">
              Talk
            </span>
          </h1>
          <p className="text-white/40 text-lg leading-relaxed">
            Got a project in mind? Want to collaborate? Or just wanna say hi? My inbox is always open 👋
          </p>
        </div>
      </section>

      {/* ── Main Content ── */}
      <section className="px-6 pb-24 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">

          {/* Left — Contact Info */}
          <div className="md:col-span-2 space-y-4">
            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1 h-7 rounded-full bg-gradient-to-b from-indigo-400 to-violet-400" />
                <h2 className="text-lg font-bold text-white">Contact Info</h2>
              </div>
              <div className="space-y-3">
                <InfoItem icon="📧" label="Email" value={CONTACT_INFO.email} href={`mailto:${CONTACT_INFO.email}`} />
                <InfoItem icon="📞" label="Phone" value={CONTACT_INFO.phone_1} href={`tel:${CONTACT_INFO.phone_1}`} />
                <InfoItem icon="📱" label="Whatsapp" value={CONTACT_INFO.phone_2} href={`https://wa.me/${CONTACT_INFO.phone_2.replace(/\D/g, "")}`} />
                <InfoItem icon="📍" label="Location" value={CONTACT_INFO.location} />
              </div>
            </GlassCard>

            <GlassCard className="p-6">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1 h-7 rounded-full bg-gradient-to-b from-indigo-400 to-violet-400" />
                <h2 className="text-lg font-bold text-white">Socials</h2>
              </div>
              <div className="space-y-3">
                <InfoItem icon="🐙" label="GitHub" value="github.com/alihassan" href={CONTACT_INFO.github_url} />
                <InfoItem icon="💼" label="LinkedIn" value="linkedin.com/in/alihassan" href={CONTACT_INFO.linkedin_url} />
              </div>
            </GlassCard>
          </div>

          {/* Right — Form */}
          <GlassCard className="md:col-span-3 p-8">
            <div className="flex items-center gap-3 mb-7">
              <div className="w-1 h-7 rounded-full bg-gradient-to-b from-indigo-400 to-violet-400" />
              <h2 className="text-lg font-bold text-white">Send a Message</h2>
            </div>
            <ContactForm />
          </GlassCard>

        </div>
      </section>

      <Footer />
    </main>
  );
}