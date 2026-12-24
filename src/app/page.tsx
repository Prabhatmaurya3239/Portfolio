import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutExperienceSection from "@/components/AboutExperienceSection";
import ResearchSection from "@/components/ResearchSection";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import CertificatesSection from "@/components/CertificatesSection";
import ContactFooter from "@/components/ContactFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] theme-transition">
      <Navbar />
      <main>
        <Hero />
        <AboutExperienceSection />
        <ResearchSection />
        <ProjectsSection />
        <SkillsSection />
        <CertificatesSection />
      </main>
      <ContactFooter />
    </div>
  );
}
