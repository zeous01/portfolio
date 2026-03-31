import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSnippet } from "@/components/AboutSnippet";
import { SkillsSection } from "@/components/SkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#060612] text-white font-sans overflow-x-hidden">
      {/* Global ambient glow */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-900/30 via-transparent to-violet-900/20 pointer-events-none z-0" />

      <Navbar />
      <HeroSection />
      <AboutSnippet />
      <SkillsSection />
      <ProjectsSection />
      <Footer />
    </main>
  );
}