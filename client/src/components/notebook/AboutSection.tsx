import { ArrowUpRight } from "lucide-react";
import { ActivitySkyline } from "@/components/notebook/ActivitySkyline";
import { Highlight } from "@/components/notebook/Highlight";
import { SectionHead } from "@/components/notebook/SectionHead";
import { itinerary, notebook, projects as teamProjects, story } from "@/data/content";
import { useCaseFiles } from "@/hooks/use-projects";

export function AboutSection() {
  const files = useCaseFiles();
  const figures = [
    { value: "8 yrs", label: "in guest service" },
    { value: "2024", label: "first line of code for a living" },
    { value: files.length, label: "public repositories" },
    { value: files.filter((f) => f.url).length, label: "of them live on the web" },
  ];

  return (
    <section id="about" className="nb-sheet scroll-mt-4" aria-label="About">
      <SectionHead
        label={notebook.about.label}
        title={
          <>
            Eight years of service, <Highlight>recompiled</Highlight>.
          </>
        }
      />

      <div className="nb-page-gutter grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
        {/* a photo taped into the notebook */}
        <figure className="relative mx-auto w-full max-w-sm -rotate-2 bg-nb-card p-3 pb-12 shadow-[0_30px_60px_-30px_rgba(31,27,22,0.45)] lg:mx-0 lg:self-start">
          <span aria-hidden className="absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 rotate-3 bg-nb-highlight/35 mix-blend-multiply" />
          <img src="/images/profile-avatar.jpg" alt="Kutluhan Gül" width={600} height={750} loading="lazy" className="aspect-[4/5] w-full object-cover grayscale-[0.25] sepia-[0.15]" />
          <figcaption className="absolute right-4 bottom-3 left-4 flex justify-between text-sm text-nb-muted">
            <span>Kutluhan, Istanbul</span>
            <span className="text-nb-label">’26</span>
          </figcaption>
        </figure>

        <div>
          <div className="nb-body space-y-6 text-nb-ink/80">
            {story.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-8 border-t border-nb-rule pt-8 sm:grid-cols-4">
            {figures.map((f) => (
              <div key={f.label}>
                <dd className="text-[clamp(1.6rem,1rem+1.6vw,2.4rem)] leading-none font-bold">{f.value}</dd>
                <dt className="mt-2 text-sm leading-snug text-nb-muted">{f.label}</dt>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <ActivitySkyline />

      <SectionHead
        label={notebook.path.label}
        title={
          <>
            The long way <Highlight>round</Highlight>.
          </>
        }
        intro={notebook.path.intro}
      />
      <ol className="nb-page-gutter">
        {itinerary.map((stop) => (
          <li
            key={`${stop.years}-${stop.title}`}
            className="grid gap-x-10 gap-y-2 border-t border-nb-rule py-7 last:border-b sm:grid-cols-[10rem_minmax(0,1fr)_6rem]"
          >
            <span className="text-sm text-nb-label tabular-nums">{stop.years}</span>
            <div>
              <p className="text-lg font-bold">{stop.title}</p>
              <p className="mt-1 text-sm text-nb-muted">{stop.place}</p>
              {stop.note && <p className="nb-body mt-3 max-w-[48rem] leading-[1.9]">{stop.note}</p>}
              {stop.link && (
                <a href={stop.link.href} target="_blank" rel="noopener noreferrer" className="nb-link nb-focus mt-3 inline-flex items-center gap-1 text-sm">
                  {stop.link.label} <ArrowUpRight className="size-3.5" aria-hidden />
                </a>
              )}
            </div>
            <span className="text-sm text-nb-muted sm:text-right">
              <span className={`mr-2 inline-block size-2 rounded-full ${stop.kind === "work" ? "bg-nb-stamp" : "bg-nb-highlight"}`} aria-hidden />
              {stop.kind}
            </span>
          </li>
        ))}
      </ol>

      <div className="nb-page-gutter pt-[clamp(56px,10svh,112px)]">
        <p className="nb-label">{notebook.team.label}</p>
        <ul className="mt-6 grid gap-5 md:grid-cols-2">
          {teamProjects.map((p) => (
            <li key={p.id} className="flex flex-col rounded-2xl border border-nb-rule bg-nb-card/60 p-6">
              <p className="text-lg font-bold">{p.title}</p>
              <p className="text-sm text-nb-label">{p.subtitle}</p>
              <p className="mt-4 flex-1 text-sm leading-[1.9] text-nb-muted">{p.role ?? p.blurb}</p>
              <p className="mt-4 text-xs text-nb-muted">{p.tech.join(" · ")}</p>
              <div className="mt-4 flex gap-5 text-sm">
                {p.links.live && (
                  <a href={p.links.live} target="_blank" rel="noopener noreferrer" className="nb-link nb-focus">
                    Live ↗
                  </a>
                )}
                {p.links.github && (
                  <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="nb-link nb-focus">
                    GitHub ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
