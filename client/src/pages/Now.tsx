import { useEffect } from "react";
import { SitePage, PageHead } from "@/components/site/SitePage";
import { now } from "@/data/content";

export default function Now() {
  useEffect(() => {
    document.title = "Now · Kutluhan Gül";
  }, []);

  return (
    <SitePage>
      <PageHead label={`Now · updated ${now.updated}`} title="What I’m up to.">
        A{" "}
        <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer" className="site-link">
          now page
        </a>
        , after Derek Sivers: what has my attention at this point, kept honest by being public.
      </PageHead>
      <dl className="site-gutter pb-[clamp(48px,10svh,120px)]">
        {now.items.map((item) => (
          <div key={item.label} className="grid gap-x-12 gap-y-3 border-t border-site-line py-9 last:border-b lg:grid-cols-[14rem_minmax(0,1fr)]">
            <dt className="site-eyebrow">{item.label}</dt>
            <dd className="max-w-[46rem] text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] leading-[1.9] text-site-ink/85">{item.text}</dd>
          </div>
        ))}
      </dl>
    </SitePage>
  );
}
