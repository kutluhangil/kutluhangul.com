import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { POSTS } from "@/data/posts";
import { dayMonthYear } from "@/lib/format";
import { useContent, useLang } from "@/lib/i18n";

const LATEST = 3;

export function NotesSection() {
  const lang = useLang();
  const text = useContent().notesTeaser;
  return (
    <section className="site-gutter pb-[clamp(40px,7vw,80px)]" aria-labelledby="notes-title">
      <div className="flex items-baseline justify-between gap-6">
        <h2 id="notes-title" className="site-h3">
          {text.title}
        </h2>
        <Link href="/blog" className="site-link inline-flex items-center gap-1.5">
          {text.all} <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
      <ol className="mt-5 grid gap-3 md:grid-cols-3">
        {POSTS[lang]
          .slice(0, LATEST)
          .map((p) => (
            <li key={p.id}>
              <Link href={`/blog#post-${p.id}`} className="site-card flex h-full flex-col gap-2 p-5 transition-colors hover:border-site-faint">
                <span className="text-lg leading-snug font-semibold">{p.title}</span>
                <span className="mt-auto text-sm text-site-faint">{dayMonthYear(p.date, lang)}</span>
              </Link>
            </li>
          ))}
      </ol>
    </section>
  );
}
