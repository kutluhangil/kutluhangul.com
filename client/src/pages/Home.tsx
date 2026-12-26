import { useEffect } from "react";
import { AboutSection } from "@/components/site/AboutSection";
import { ContactSection } from "@/components/site/ContactSection";
import { Hero } from "@/components/site/Hero";
import { NotesSection } from "@/components/site/NotesSection";
import { ServicesSection } from "@/components/site/ServicesSection";
import { SitePage } from "@/components/site/SitePage";
import { SitesSection } from "@/components/site/SitesSection";

export default function Home() {
  useEffect(() => {
    document.title = "Kutluhan Gül — Full Stack Developer";
  }, []);

  return (
    <SitePage>
      <Hero />
      <ServicesSection />
      <SitesSection />
      <AboutSection />
      <NotesSection />
      <ContactSection />
    </SitePage>
  );
}
