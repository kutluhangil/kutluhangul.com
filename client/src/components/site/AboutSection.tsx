import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { Globe } from "@/components/site/Globe";
import { SectionHead } from "@/components/site/SectionHead";
import { profile, stops } from "@/data/content";

export function AboutSection() {
  return (
    <section id="about" className="site-section site-gutter grid items-center gap-x-16 gap-y-12 overflow-hidden lg:grid-cols-2" aria-label="About">
      <div>
        <SectionHead
          title={
            <>
              Hotels taught me <em>service</em>. Now I build with it.
            </>
          }
          intro="Eight years with guests and sellers in front of me, then a deliberate jump into software in 2024."
        />
        <ol className="mt-8 divide-y divide-site-line border-y border-site-line">
          {stops.map((s) => (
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
            The whole story <ArrowRight className="size-4" aria-hidden />
          </Link>
          <a href={profile.certificate} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
            Certificate
          </a>
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-[35rem]">
        <Globe />
        <img src="/images/profile-avatar.jpg" alt={profile.name} width={512} height={512} loading="lazy" className="about-photo" />
      </div>
    </section>
  );
}
