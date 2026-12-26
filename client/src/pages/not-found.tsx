import { useEffect } from "react";
import { Link } from "wouter";
import { SitePage, PageHead } from "@/components/site/SitePage";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found · Kutluhan Gül";
  }, []);

  return (
    <SitePage>
      <PageHead label="404" title="This page doesn’t exist">
        The address doesn’t lead anywhere.{" "}
        <Link href="/" className="site-link">
          Back to the start
        </Link>
        , or open the{" "}
        <Link href="/work" className="site-link">
          repositories
        </Link>
        .
      </PageHead>
      <div className="pb-[clamp(48px,10svh,120px)]" />
    </SitePage>
  );
}
