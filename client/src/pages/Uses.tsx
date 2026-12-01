import { useEffect } from "react";
import { NotebookPage, PageHead } from "@/components/notebook/NotebookPage";
import { uses } from "@/data/content";

export default function Uses() {
  useEffect(() => {
    document.title = "Uses · Kutluhan Gül";
  }, []);

  return (
    <NotebookPage>
      <PageHead label="Uses" title="The desk, the tools.">
        The hardware, software and services behind everything on this site.
      </PageHead>
      <div className="nb-page-gutter grid gap-12 pb-[clamp(48px,10svh,120px)] md:grid-cols-2">
        {uses.map((group) => (
          <section key={group.heading} className="border-t border-nb-ink pt-5" aria-label={group.heading}>
            <h2 className="text-xl font-bold">{group.heading}</h2>
            <p className="text-sm text-nb-label">{group.sub}</p>
            <ul className="mt-6 divide-y divide-nb-rule">
              {group.items.map((item) => (
                <li key={item.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5">
                  {item.url ? (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="nb-link nb-focus">
                      {item.name} ↗
                    </a>
                  ) : (
                    <span className="font-bold">{item.name}</span>
                  )}
                  <span className="text-sm text-nb-muted">{item.note}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </NotebookPage>
  );
}
