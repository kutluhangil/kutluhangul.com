import { useEffect } from "react";
import { Link } from "wouter";
import { NotebookPage, PageHead } from "@/components/notebook/NotebookPage";

export default function NotFound() {
  useEffect(() => {
    document.title = "Page not found · Kutluhan Gül";
  }, []);

  return (
    <NotebookPage>
      <PageHead label="404" title="This page was torn out.">
        The address doesn’t lead anywhere any more.{" "}
        <Link href="/" className="nb-link nb-focus">
          Back to the first page
        </Link>
        , or open the{" "}
        <Link href="/#files" className="nb-link nb-focus">
          case files
        </Link>
        .
      </PageHead>
      <div className="pb-[clamp(48px,10svh,120px)]" />
    </NotebookPage>
  );
}
