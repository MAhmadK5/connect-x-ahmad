import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProjectsSection from "@/components/ProjectsSection";
import CertificatesSection from "@/components/CertificatesSection";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="relative w-full min-h-screen bg-[#0a0a0a] overflow-x-hidden font-sans">
      
      {/* 1. Hero Wrapper */}
      <div className="relative w-full h-screen">
        <Header />
        <Hero />
      </div>

      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <CertificatesSection />
      <ContactSection />
      
      {/* 2. The Unstoppable Footer */}
      <Footer />
      
    </main>
  );
}