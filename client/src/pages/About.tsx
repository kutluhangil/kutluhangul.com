import { useEffect, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { ActivitySkyline } from "@/components/site/ActivitySkyline";
import { PageHead, SitePage } from "@/components/site/SitePage";
import { certificate, itinerary, profile, projects as teamProjects, story, toolkit } from "@/data/content";

/** The long version: the story, the path, the toolkit, the course projects and the certificate. */
export default function About() {
  useEffect(() => {
    document.title = "About · Kutluhan Gül";
  }, []);

  return (
    <SitePage>
      <PageHead label={profile.location} title="From the front desk to full stack" />
      <div className="site-gutter grid items-start gap-12 lg:grid-cols-[17rem_1fr] lg:gap-20">
        <img src="/images/profile-avatar.jpg" alt={profile.name} width={512} height={512} className="w-full max-w-[17rem] rounded-3xl" />
        <div className="space-y-5 text-lg leading-[1.7] text-site-ink/85 [&>p]:max-w-[42rem]">
          {story.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className="flex flex-wrap gap-2.5 pt-2">
            <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              Résumé <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a href={profile.certificate} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Certificate
            </a>
          </div>
        </div>
      </div>

      <Block title="The path">
        <ol className="divide-y divide-site-line border-y border-site-line">
          {itinerary.map((stop) => (
            <li key={`${stop.years}-${stop.title}`} className="grid gap-x-10 gap-y-1 py-5 sm:grid-cols-[9rem_minmax(0,1fr)]">
              <span className="text-[15px] text-site-faint tabular-nums">{stop.years}</span>
              <div>
                <h3 className="text-lg font-semibold">{stop.title}</h3>
                <p className="text-[15px] text-site-muted">{stop.place}</p>
                {stop.note && <p className="site-body mt-2 max-w-[44rem]">{stop.note}</p>}
              </div>
            </li>
          ))}
        </ol>
        <p className="site-body mt-6 max-w-[44rem]">The GoIT program: {certificate}</p>
      </Block>

      <ActivitySkyline />

      <Block title="Toolkit">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {toolkit.map((group) => (
            <div key={group.heading}>
              <h3 className="text-lg font-semibold">{group.heading}</h3>
              <ul className="mt-3 space-y-2 text-site-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Team projects at GoIT">
        <ul className="grid gap-4 md:grid-cols-2">
          {teamProjects.map((p) => (
            <li key={p.id} className="site-card flex flex-col p-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-[15px] text-site-faint">{p.subtitle}</p>
              <p className="site-body mt-3 mb-5">{p.role ?? p.blurb}</p>
              <p className="mt-auto flex gap-5">
                {p.links.live && (
                  <a href={p.links.live} target="_blank" rel="noopener noreferrer" className="site-link" aria-label={`${p.title}, live`}>
                    Live
                  </a>
                )}
                {p.links.github && (
                  <a href={p.links.github} target="_blank" rel="noopener noreferrer" className="site-link" aria-label={`${p.title} on GitHub`}>
                    GitHub
                  </a>
                )}
              </p>
            </li>
          ))}
        </ul>
      </Block>
    </SitePage>
  );
}

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="site-gutter pt-[clamp(56px,8vw,96px)]" aria-label={title}>
      <h2 className="site-h2 mb-7">{title}</h2>
      {children}
    </section>
  );
}
