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

/** The notebook home page. Plan: docs/redesign-plan.md */
export default function Home() {
  return (
    <div className="notebook">
      <main id="main">
        <NotebookHero />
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
