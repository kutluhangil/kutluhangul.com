import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The heading a section opens with. */
export function SectionHead({ label, title, intro, center }: { label?: ReactNode; title: ReactNode; intro?: ReactNode; center?: boolean }) {
  return (
    <header className={cn("max-w-[44rem]", center && "mx-auto text-center")}>
      {label && <p className="site-eyebrow mb-3">{label}</p>}
      <h2 className="site-h2">{title}</h2>
      {intro && <p className="site-lead mt-4">{intro}</p>}
    </header>
  );
}
