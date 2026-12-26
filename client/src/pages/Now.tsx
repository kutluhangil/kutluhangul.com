import { PageHead, SitePage } from "@/components/site/SitePage";
import { useContent, usePageMeta } from "@/lib/i18n";

export default function Now() {
  const { now } = useContent();
  usePageMeta(now.page);

  return (
    <SitePage>
      <PageHead label={now.label} title={now.title}>
        {now.intro}{" "}
        <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer" className="site-link">
          {now.link}
        </a>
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
