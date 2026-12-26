import { useState } from "react";
import { SitePage, PageHead } from "@/components/site/SitePage";
import { POSTS, type Post } from "@/data/posts";
import { dayMonthYear } from "@/lib/format";
import { useContent, useLang, usePageMeta } from "@/lib/i18n";

const CATEGORIES = ["All", "Dev", "Notes"] as const;
type Category = (typeof CATEGORIES)[number];

export default function Blog() {
  const [category, setCategory] = useState<Category>("All");
  const { blog } = useContent();
  usePageMeta(blog.page);
  const shown = POSTS[useLang()].filter((p) => category === "All" || p.category === category);

  return (
    <SitePage>
      <PageHead label={blog.label} title={blog.title}>
        {blog.intro}
      </PageHead>

      <div className="site-gutter pb-[clamp(48px,10svh,120px)]">
        <div className="flex flex-wrap gap-2 border-y border-site-line py-5" role="group" aria-label={blog.category}>
          {CATEGORIES.map((c) => (
            <button key={c} type="button" className="site-chip" aria-pressed={category === c} onClick={() => setCategory(c)}>
              {blog.categories[c]}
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
  const lang = useLang();
  const { blog } = useContent();
  return (
    <article id={`post-${post.id}`} className="grid scroll-mt-6 gap-x-12 gap-y-4 py-12 lg:grid-cols-[14rem_minmax(0,1fr)]">
      <p className="text-sm text-site-faint">
        {blog.categories[post.category]} · {dayMonthYear(post.date, lang)}
        <br />
        <span className="text-site-muted">{blog.readTime(post.readTime)}</span>
      </p>
      <div className="max-w-[46rem]">
        <h2 className="text-[clamp(1.4rem,1rem+1.2vw,2.1rem)] leading-tight font-semibold tracking-[-0.01em]">{post.title}</h2>
        <div className="site-body mt-5 space-y-4 [&_li]:leading-[1.9] [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">{post.excerpt}</div>
        {typeof post.excerpt === "string" && <p className="mt-6 text-sm text-site-faint">{blog.soon}</p>}
      </div>
    </article>
  );
}
