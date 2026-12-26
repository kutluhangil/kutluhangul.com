import { Link } from "wouter";
import { PageHead, SitePage } from "@/components/site/SitePage";
import { useContent, usePageMeta } from "@/lib/i18n";

export default function NotFound() {
  const { notFound: text } = useContent();
  usePageMeta(text.page);

  return (
    <SitePage>
      <PageHead label="404" title={text.title}>
        {text.text}
      </PageHead>
      <div className="site-gutter flex flex-wrap gap-2.5 pb-[clamp(48px,10svh,120px)]">
        <Link href="/" className="btn btn-solid">
          {text.home}
        </Link>
        <Link href="/work" className="btn btn-ghost">
          {text.work}
        </Link>
      </div>
    </SitePage>
  );
}
