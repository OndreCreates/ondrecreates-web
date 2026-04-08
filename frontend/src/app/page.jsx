import Hero from "@/features/home/hero";
import AboutSection from "@/features/about/about-section";
import SkillsSection from "@/features/skills/skills-section";
import ProjectsSection from "@/features/projects/projects-section";
import ContactSection from "@/features/contact/contact-section";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <ContactSection />
    </main>
  );
}
