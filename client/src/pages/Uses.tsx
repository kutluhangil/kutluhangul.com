import { SitePage, PageHead } from "@/components/site/SitePage";
import { useContent, usePageMeta } from "@/lib/i18n";

export default function Uses() {
  const { uses } = useContent();
  usePageMeta(uses.page);

  return (
    <SitePage>
      <PageHead label={uses.page} title={uses.title}>
        {uses.intro}
      </PageHead>
      <div className="site-gutter grid gap-12 pb-[clamp(48px,10svh,120px)] md:grid-cols-2">
        {uses.groups.map((group) => (
          <section key={group.heading} className="border-t border-site-ink pt-5" aria-label={group.heading}>
            <h2 className="text-xl font-semibold">{group.heading}</h2>
            <p className="text-sm text-site-faint">{group.sub}</p>
            <ul className="mt-6 divide-y divide-site-line">
              {group.items.map((item) => (
                <li key={item.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5">
                  {item.url ? (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="site-link">
                      {item.name} ↗
                    </a>
                  ) : (
                    <span className="font-semibold">{item.name}</span>
                  )}
                  <span className="text-sm text-site-muted">{item.note}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </SitePage>
  );
}
