import { useEffect, useState } from "react";
import { SitePage, PageHead } from "@/components/site/SitePage";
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
    <SitePage>
      <PageHead label="Writing" title="Notes">
        The journey, technical notes and project breakdowns.
      </PageHead>

      <div className="site-gutter pb-[clamp(48px,10svh,120px)]">
        <div className="flex flex-wrap gap-2 border-y border-site-line py-5" role="group" aria-label="Category">
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className="site-chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {c}
            </button>
          ))}
        </div>

        <div className="divide-y divide-site-line">
          {shown.map((post) => (
            <Entry key={post.id} post={post} />
          ))}
        </div>
      </div>
    </SitePage>
  );
}

function Entry({ post }: { post: Post }) {
  return (
    <article id={`post-${post.id}`} className="grid scroll-mt-6 gap-x-12 gap-y-4 py-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <p className="text-sm text-site-faint">
        {post.category} · {dayMonthYear(post.date)}
        <br />
        <span className="text-site-muted">{post.readTime}</span>
      </p>
      <div className="max-w-[46rem]">
        <h2 className="text-[clamp(1.4rem,1rem+1.2vw,2.1rem)] leading-tight font-semibold tracking-[-0.01em]">{post.title}</h2>
        <div className="site-body mt-5 space-y-4 [&_li]:leading-[1.9] [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">{post.excerpt}</div>
        {typeof post.excerpt === "string" && <p className="mt-6 text-sm text-site-faint">Full story soon.</p>}
      </div>
    </article>
  );
}
