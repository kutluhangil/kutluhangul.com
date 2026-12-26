import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { SectionHead } from "@/components/site/SectionHead";
import { ProjectDeck } from "@/components/ui/scroll-stacking-cards";
import { useProjects } from "@/hooks/use-projects";

/** The deck stays short; /work lists every site. */
const SHOWN = 6;
const CARD_STEP_SVH = 45;

export function SitesSection() {
  const sites = useProjects();

  return (
    <section id="work" className="pt-[clamp(56px,9vw,112px)]" aria-label="Sites">
      <div className="site-gutter">
        <SectionHead
          center
          title={
            <>
              Sites I made, <span className="site-mark">still running</span>
            </>
          }
          intro="Each card is the front page as it looks today."
        />
      </div>
      <ProjectDeck projects={sites.slice(0, SHOWN)} ground="rgb(var(--site-page))" step={CARD_STEP_SVH} className="-mt-32 sm:-mt-16" />
      <p className="relative -mt-24 text-center sm:-mt-4">
        <Link href="/work?show=live" className="btn btn-ghost">
          All {sites.length} sites <ArrowRight className="size-4" aria-hidden />
        </Link>
      </p>
    </section>
  );
}
