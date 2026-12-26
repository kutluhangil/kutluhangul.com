import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { ActivitySkyline } from "@/components/site/ActivitySkyline";
import { PageHead, SitePage } from "@/components/site/SitePage";
import { profile } from "@/data/profile";
import { useContent, usePageMeta } from "@/lib/i18n";

/** The long version: the story, the path, the toolkit, the course projects and the certificate. */
export default function About() {
  const { about, locationLong } = useContent();
  usePageMeta(about.page);

  return (
    <SitePage>
      <PageHead label={locationLong} title={about.title} />
      <div className="site-gutter grid items-start gap-12 lg:grid-cols-[17rem_1fr] lg:gap-20">
        <img src="/images/profile-avatar.jpg" alt={profile.name} width={512} height={512} className="w-full max-w-[17rem] rounded-3xl" />
        <div className="space-y-5 text-lg leading-[1.7] text-site-ink/85 [&>p]:max-w-[42rem]">
          {about.story.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
          <div className="flex flex-wrap gap-2.5 pt-2">
            <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              {about.resume} <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a href={profile.certificate} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              {about.certificate}
            </a>
          </div>
        </div>
      </div>

      <Block title={about.path}>
        <ol className="divide-y divide-site-line border-y border-site-line">
          {about.itinerary.map((stop) => (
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
        <p className="site-body mt-6 max-w-[44rem]">{about.program} {about.certificateNote}</p>
      </Block>

      <ActivitySkyline />

      <Block title={about.toolkit}>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {about.tools.map((group) => (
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

      <Block title={about.team}>
        <ul className="grid gap-4 md:grid-cols-2">
          {about.projects.map((p) => (
            <li key={p.title} className="site-card flex flex-col p-6">
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="text-[15px] text-site-faint">{p.subtitle}</p>
              <p className="site-body mt-3 mb-5">{p.role}</p>
              <p className="mt-auto flex gap-5">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="site-link" aria-label={about.liveOf(p.title)}>
                    {about.live}
                  </a>
                )}
                {p.github && (
                  <a href={p.github} target="_blank" rel="noopener noreferrer" className="site-link" aria-label={about.githubOf(p.title)}>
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
