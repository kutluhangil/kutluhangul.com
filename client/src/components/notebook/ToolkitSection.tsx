import { Highlight } from "@/components/notebook/Highlight";
import { SectionHead } from "@/components/notebook/SectionHead";
import { notebook, toolkit } from "@/data/content";

export function ToolkitSection() {
  return (
    <section id="toolkit" className="nb-sheet scroll-mt-4" aria-label="Toolkit">
      <SectionHead
        label={notebook.toolkit.label}
        title={
          <>
            The tools on the <Highlight>desk</Highlight>.
          </>
        }
        intro={notebook.toolkit.intro}
      />
      <div className="nb-page-gutter grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {toolkit.map((group) => (
          <div key={group.heading} className="border-t border-nb-ink pt-5">
            <h3 className="text-lg font-bold">{group.heading}</h3>
            <p className="text-sm text-nb-label">{group.sub}</p>
            <ul className="mt-5 space-y-2.5 text-[15px] text-nb-muted">
              {group.items.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden className="text-nb-label">–</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
