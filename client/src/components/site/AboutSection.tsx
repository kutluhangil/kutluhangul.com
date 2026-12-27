import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Globe } from "@/components/site/Globe";
import { SectionHead } from "@/components/site/SectionHead";
import { profile } from "@/data/profile";
import { Rich, useContent } from "@/lib/i18n";

export function AboutSection() {
  const { aboutTeaser: text, nav } = useContent();
  return (
    <section id="about" className="site-section site-gutter grid items-center gap-x-16 gap-y-12 overflow-hidden lg:grid-cols-2" aria-label={nav.about}>
      <div data-solid="box">
        <SectionHead
          title={<Rich text={text.title} />}
          intro={text.intro}
        />
        <ol className="mt-8 divide-y divide-site-line border-y border-site-line">
          {text.stops.map((s) => (
            <li key={s.place} className="grid gap-x-6 py-4 sm:grid-cols-[8rem_1fr]">
              <span className="text-[15px] text-site-faint tabular-nums">{s.years}</span>
              <span>
                <b className="font-semibold">{s.place}</b>
                <span className="block text-[15px] text-site-muted">{s.role}</span>
              </span>
            </li>
          ))}
        </ol>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <Link href="/about" className="btn btn-solid">
            {text.story} <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a href={profile.certificate} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            {text.certificate}
          </a>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-[35rem]">
        <div data-solid="circle" className="w-full">
          <Globe label={text.globe} />
        </div>
        <img src="/images/profile-avatar.jpg" alt={profile.name} width={512} height={512} loading="lazy" data-solid="box" className="about-photo" />
      </div>
    </section>
  );
}
