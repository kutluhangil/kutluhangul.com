import { ProjectDeck } from "@/components/ui/scroll-stacking-cards";
import { Highlight } from "@/components/notebook/Highlight";
import { Figures, SectionHead } from "@/components/notebook/SectionHead";
import { notebook } from "@/data/content";
import { useProjects } from "@/hooks/use-projects";

const PAPER = "rgb(var(--nb-paper, 241 235 225))";
const CARD_STEP_SVH = 70;

export function WorkSection() {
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
        intro={notebook.work.intro}
        aside={<Figures items={[{ label: "Sites", value: projects.length }, { label: "Languages", value: languages }]} />}
      />

      <ProjectDeck projects={projects} ground={PAPER} step={CARD_STEP_SVH} />

      <p className="nb-page-gutter nb-body pt-10 pb-4">
        That’s the deck. Every repository behind it, and the ones without a homepage, is in the{" "}
        <a href="#files" className="nb-link nb-focus">
          case files
        </a>{" "}
        below.
      </p>
    </section>
  );
}
