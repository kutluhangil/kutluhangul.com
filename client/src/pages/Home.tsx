import { lazy, Suspense } from "react";
import { usePortfolioTheme } from "@/components/portfolio-theme";
import { NotebookHero } from "@/components/notebook/NotebookHero";
import { AppsSection } from "@/components/notebook/AppsSection";
import { WorkSection } from "@/components/notebook/WorkSection";
import { CaseFilesSection } from "@/components/notebook/CaseFilesSection";
import { AboutSection } from "@/components/notebook/AboutSection";
import { ToolkitSection } from "@/components/notebook/ToolkitSection";
import { CertificateSection } from "@/components/notebook/CertificateSection";
import { NotesSection } from "@/components/notebook/NotesSection";
import { ContactSection } from "@/components/notebook/ContactSection";
import { NotebookFooter } from "@/components/notebook/NotebookFooter";

const OrangeHero = lazy(() => import("@/components/orange/OrangeHero"));

/** The two editions share the same portfolio sections and anchors. */
export default function Home() {
  const theme = usePortfolioTheme();

  return (
    <div className="notebook portfolio-home">
      <main id="main">
        {theme === "light" ? (
          <NotebookHero />
        ) : (
          <Suspense fallback={<div className="mainframe-hero" aria-hidden />}>
            <OrangeHero />
          </Suspense>
        )}
        <AppsSection />
        <WorkSection />
        <CaseFilesSection />
        <AboutSection />
        <ToolkitSection />
        <CertificateSection />
        <NotesSection />
        <ContactSection />
      </main>
      <NotebookFooter />
    </div>
  );
}
