import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { ContourBackdrop } from "@/components/visuals/ContourBackdrop";

type PageHeroVariant = "standard" | "agriculture" | "editorial" | "product";

export function PageHero({
  title,
  description,
  crumb,
  variant = "standard",
  children,
}: {
  title: string;
  description: string;
  crumb: string;
  variant?: PageHeroVariant;
  children?: ReactNode;
}) {
  return (
    <section className={`site-page-hero site-page-hero-${variant} relative isolate overflow-hidden border-b border-deep/10 bg-mist`}>
      <ContourBackdrop className="site-page-hero-contours text-maize-300 opacity-[0.16]" seed={1.3} />
      <div className="site-page-hero-light pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative py-14 sm:py-20 lg:py-24">
        <nav aria-label="Breadcrumb" className="font-sans text-sm text-white/60">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-maize-300">
              {crumb}
            </li>
          </ol>
        </nav>
        <p className="mt-8 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-field-300 sm:text-sm">Ntinginya Tech <span className="text-white/35">/</span> {crumb}</p>
        <h1 className="mt-4 max-w-4xl font-sans text-4xl font-semibold leading-[1.02] tracking-[-0.045em] text-balance text-white sm:text-5xl lg:text-7xl">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75 text-pretty sm:text-xl sm:leading-relaxed">{description}</p>
        {children ? <div className="mt-8 text-white">{children}</div> : null}
        <div className="mt-10 flex items-center gap-3 font-sans text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-white/40">
          <span className="h-px w-9 bg-maize-300/70" /> Ideas made tangible
        </div>
      </Container>
    </section>
  );
}
