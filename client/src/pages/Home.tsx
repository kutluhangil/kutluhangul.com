import { AboutSection } from "@/components/site/AboutSection";
import { ActivitySkyline } from "@/components/site/ActivitySkyline";
import { ContactSection } from "@/components/site/ContactSection";
import { Hero } from "@/components/site/Hero";
import { LinkedInSection } from "@/components/site/LinkedInSection";
import { NotesSection } from "@/components/site/NotesSection";
import { ServicesSection } from "@/components/site/ServicesSection";
import { SitePage } from "@/components/site/SitePage";
import { SitesSection } from "@/components/site/SitesSection";
import { usePageMeta } from "@/lib/i18n";

export default function Home() {
  usePageMeta();

  return (
    <SitePage fallZone>
      <Hero />
      <ServicesSection />
      <SitesSection />
      <AboutSection />
      <ActivitySkyline autoplay className="pb-[clamp(48px,7vw,88px)]" />
      <NotesSection />
      <LinkedInSection />
      <ContactSection />
    </SitePage>
  );
}
