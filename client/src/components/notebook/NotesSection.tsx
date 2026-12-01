import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import { Highlight } from "@/components/notebook/Highlight";
import { SectionHead } from "@/components/notebook/SectionHead";
import { notebook } from "@/data/content";
import { posts } from "@/data/posts";
import { dayMonthYear } from "@/lib/format";

const LATEST = 3;

export function NotesSection() {
  const latest = posts.filter((p) => p.published).slice(0, LATEST);

  return (
    <section id="notes" className="nb-sheet scroll-mt-4" aria-label="Notes">
      <SectionHead
        label={notebook.notes.label}
        title={
          <>
            From the <Highlight>margins</Highlight>.
          </>
        }
        aside={
          <Link href="/blog" className="nb-link nb-focus inline-flex items-center gap-2 text-sm">
            All notes <ArrowRight className="size-4" aria-hidden />
          </Link>
        }
      />
      <ol className="nb-page-gutter grid gap-5 md:grid-cols-3">
        {latest.map((p) => (
          <li key={p.id}>
            <Link href={`/blog#post-${p.id}`} className="group nb-focus flex h-full flex-col rounded-2xl border border-nb-rule p-6 transition-colors hover:border-nb-ink">
              <span className="text-sm text-nb-label">
                {p.category} · {dayMonthYear(p.date)}
              </span>
              <span className="mt-4 text-lg leading-snug font-bold group-hover:underline group-hover:decoration-nb-rule group-hover:underline-offset-4">{p.title}</span>
              <span className="mt-auto pt-6 text-sm text-nb-muted">{p.readTime}</span>
            </Link>
          </li>
        ))}
      </ol>
    </section>
  );
}
