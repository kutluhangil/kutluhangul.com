import { usePortfolioTheme } from "@/components/portfolio-theme";
import { OrangeProjectGrid } from "@/components/orange/OrangeProjectGrid";
import { ProjectDeck } from "@/components/ui/scroll-stacking-cards";
import { Highlight } from "@/components/notebook/Highlight";
import { Figures, SectionHead } from "@/components/notebook/SectionHead";
import { notebook, orange } from "@/data/content";
import { useProjects } from "@/hooks/use-projects";

const PAPER = "#f1ebe1";
const CARD_STEP_SVH = 70;

export function WorkSection() {
  const theme = usePortfolioTheme();
  const projects = useProjects();
  const languages = new Set(projects.map((p) => p.language).filter(Boolean)).size;

  return (
    <section id="work" className="nb-sheet" aria-label="Work">
      <SectionHead
        label={`${notebook.work.label} · ${projects.length} live sites`}
        title={
          <>
            Everything I’ve shipped, still <Highlight>running</Highlight>.
          </>
        }
        intro={theme === "orange" ? orange.workIntro : notebook.work.intro}
        aside={<Figures items={[{ label: "Sites", value: projects.length }, { label: "Languages", value: languages }]} />}
      />

      {theme === "orange" ? (
        <OrangeProjectGrid projects={projects} />
      ) : (
        <ProjectDeck projects={projects} ground={PAPER} step={CARD_STEP_SVH} />
      )}

      <p className="nb-page-gutter nb-body pt-10 pb-4">
        {theme === "orange" ? "Browse the repositories and code-only projects in the " : "That’s the deck. Every repository behind it, and the ones without a homepage, is in the "}
        <a href="#files" className="nb-link nb-focus">
          case files
        </a>{" "}
        below.
      </p>
    </section>
  );
}
