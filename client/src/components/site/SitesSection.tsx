import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { AiQuotes } from "@/components/site/AiQuotes";
import { SectionHead } from "@/components/site/SectionHead";
import { ProjectDeck } from "@/components/ui/scroll-stacking-cards";
import { useProjects } from "@/hooks/use-projects";
import { host } from "@/lib/format";
import { Rich, useContent } from "@/lib/i18n";

/** The deck stays short; /work lists every site. */
const SHOWN = 6;
const CARD_STEP_SVH = 45;

export function SitesSection() {
  const sites = useProjects();
  const text = useContent().sites;

  return (
    <section id="work" className="pt-[clamp(56px,9vw,112px)]" aria-label={text.label}>
      <div className="site-gutter">
        <div data-solid="box" className="mx-auto w-fit max-w-full">
          <SectionHead
            center
            title={<Rich text={text.title} />}
            intro={text.intro}
          />
        </div>
      </div>
      <ProjectDeck
        projects={sites.slice(0, SHOWN)}
        label={text.deck}
        shotLabel={(p) => text.shot(host(p.url))}
        visitLabel={(p) => text.visit(p.name, host(p.url))}
        ground="rgb(var(--site-page))"
        step={CARD_STEP_SVH}
        className="-mt-32 sm:-mt-16"
      />
      <div className="relative -mt-20 sm:-mt-8">
        <AiQuotes quotes={text.quotes} label={text.quotesLabel} />
        <p className="mt-6 text-center">
          <Link href="/work?show=live" data-solid="pill" className="btn btn-ghost">
            {text.all(sites.length)} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </p>
      </div>
    </section>
  );
}
