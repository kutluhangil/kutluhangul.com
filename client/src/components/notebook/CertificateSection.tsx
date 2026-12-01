import { ArrowUpRight } from "lucide-react";
import { Highlight } from "@/components/notebook/Highlight";
import { SectionHead } from "@/components/notebook/SectionHead";
import { notebook, profile } from "@/data/content";

export function CertificateSection() {
  return (
    <section id="certificate" className="nb-sheet scroll-mt-4" aria-label="Credentials">
      <SectionHead
        label={notebook.certificate.label}
        title={
          <>
            Signed, sealed, <Highlight>certified</Highlight>.
          </>
        }
      />
      <div className="nb-page-gutter grid items-center gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-24">
        {/* an index card with the school's stamp */}
        <a
          href={profile.certificate}
          target="_blank"
          rel="noopener noreferrer"
          className="group nb-focus relative mx-auto block w-full max-w-md rotate-1 rounded-sm bg-nb-card p-8 shadow-[0_30px_60px_-30px_rgba(31,27,22,0.45)] transition-transform duration-500 hover:rotate-0 lg:mx-0"
          style={{ backgroundImage: "repeating-linear-gradient(transparent 0 31px, rgba(162,123,84,0.22) 31px 32px)", backgroundPosition: "0 22px" }}
        >
          <p className="nb-label">Certificate of completion</p>
          <p className="mt-6 text-3xl leading-tight font-bold">Full Stack Developer</p>
          <p className="mt-2 text-nb-muted">IT School GoIT · 2025 — 2026</p>
          <p className="mt-10 text-sm text-nb-muted">Awarded to</p>
          <p className="text-xl font-bold">{profile.name}</p>
          <span
            aria-hidden
            className="absolute right-6 bottom-6 grid size-24 -rotate-12 place-items-center rounded-full border-[3px] border-nb-stamp text-center text-[11px] leading-tight font-bold tracking-[0.12em] text-nb-stamp uppercase opacity-80 mix-blend-multiply"
          >
            700+
            <br />
            hours
          </span>
          <span className="mt-8 inline-flex items-center gap-1 text-sm font-bold underline decoration-nb-rule underline-offset-4 group-hover:decoration-nb-ink">
            Open the PDF <ArrowUpRight className="size-4" aria-hidden />
          </span>
        </a>
        <div>
          <p className="nb-body max-w-[42rem] text-nb-ink/80">{notebook.certificate.body}</p>
          <p className="nb-body mt-6 max-w-[42rem]">
            Before that: a bachelor’s in tourism and hotel management, a master’s in tourism and travel services management, and associate degrees in web coding and
            computer programming from Anadolu University.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.certificate} target="_blank" rel="noopener noreferrer" className="nb-button nb-focus">
              View certificate <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <a href={profile.cv} target="_blank" rel="noopener noreferrer" className="nb-button-ghost nb-focus">
              Download CV <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
