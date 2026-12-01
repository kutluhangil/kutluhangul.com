import { useEffect, useState } from "react";
import { NotebookPage, PageHead } from "@/components/notebook/NotebookPage";
import { posts, type Post } from "@/data/posts";
import { dayMonthYear } from "@/lib/format";

const CATEGORIES = ["All", "Dev", "Notes"] as const;
type Category = (typeof CATEGORIES)[number];

export default function Blog() {
  const [category, setCategory] = useState<Category>("All");
  const shown = posts.filter((p) => p.published && (category === "All" || p.category === category));

  useEffect(() => {
    document.title = "Notes · Kutluhan Gül";
  }, []);

  return (
    <NotebookPage>
      <PageHead label="Notes" title="From the margins.">
        The journey, technical notes and project breakdowns.
      </PageHead>

      <div className="nb-page-gutter pb-[clamp(48px,10svh,120px)]">
        <div className="flex flex-wrap gap-2 border-y border-nb-rule py-5" role="group" aria-label="Category">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className="nb-chip nb-focus" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="divide-y divide-nb-rule">
          {shown.map((post) => (
            <Entry key={post.id} post={post} />
          ))}
        </div>
      </div>
    </NotebookPage>
  );
}

function Entry({ post }: { post: Post }) {
  return (
    <article id={`post-${post.id}`} className="grid scroll-mt-6 gap-x-12 gap-y-4 py-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <p className="text-sm text-nb-label">
        {post.category} · {dayMonthYear(post.date)}
        <br />
        <span className="text-nb-muted">{post.readTime}</span>
      </p>
      <div className="max-w-[46rem]">
        <h2 className="text-[clamp(1.4rem,1rem+1.2vw,2.1rem)] leading-tight font-bold tracking-[-0.01em]">{post.title}</h2>
        <div className="nb-body mt-5 space-y-4 [&_li]:leading-[1.9] [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">{post.excerpt}</div>
        {typeof post.excerpt === "string" && <p className="mt-6 text-sm text-nb-label">Full story soon.</p>}
      </div>
    </article>
  );
}
