import type { ReactNode } from "react";

/** The ruled heading every notebook section opens with. */
export function SectionHead({ label, title, intro, aside }: { label: ReactNode; title: ReactNode; intro?: ReactNode; aside?: ReactNode }) {
  return (
    <header className="nb-section-head nb-page-gutter pt-[clamp(72px,14svh,160px)] pb-[clamp(24px,6svh,64px)]">
      <div className="h-px bg-nb-rule" aria-hidden />
      <p className="nb-label mt-8">{label}</p>
      <h2 className="nb-h2 mt-5">{title}</h2>
      {(intro || aside) && (
        <div className="mt-6 flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
          {intro && <p className="nb-body max-w-[46rem]">{intro}</p>}
          {aside}
        </div>
      )}
    </header>
  );
}

/** Small figures beside a section intro. */
export function Figures({ items }: { items: { label: string; value: ReactNode }[] }) {
  return (
    <dl className="flex gap-10 text-sm text-nb-muted">
      {items.map((it) => (
        <div key={it.label}>
          <dt className="tracking-[0.08em] text-nb-label uppercase">{it.label}</dt>
          <dd className="mt-1 text-2xl font-bold text-nb-ink">{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}
