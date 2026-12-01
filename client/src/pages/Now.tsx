import { useEffect } from "react";
import { NotebookPage, PageHead } from "@/components/notebook/NotebookPage";
import { now } from "@/data/content";

export default function Now() {
  useEffect(() => {
    document.title = "Now · Kutluhan Gül";
  }, []);

  return (
    <NotebookPage>
      <PageHead label={`Now · updated ${now.updated}`} title="What I’m up to.">
        A{" "}
        <a href="https://nownownow.com/about" target="_blank" rel="noopener noreferrer" className="nb-link">
          now page
        </a>
        , after Derek Sivers: what has my attention at this point, kept honest by being public.
      </PageHead>
      <dl className="nb-page-gutter pb-[clamp(48px,10svh,120px)]">
        {now.items.map((item) => (
          <div key={item.label} className="grid gap-x-12 gap-y-3 border-t border-nb-rule py-9 last:border-b lg:grid-cols-[14rem_minmax(0,1fr)]">
            <dt className="nb-label">{item.label}</dt>
            <dd className="max-w-[46rem] text-[clamp(1rem,0.9rem+0.4vw,1.25rem)] leading-[1.9] text-nb-ink/85">{item.text}</dd>
          </div>
        ))}
      </dl>
    </NotebookPage>
  );
}
