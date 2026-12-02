import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  trail?: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, intro, trail, children }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 grid-lines opacity-60" aria-hidden="true" />
      <div
        className="absolute -right-40 -top-32 h-[420px] w-[420px] rounded-full border border-white/10"
        aria-hidden="true"
      />
      <div className="container-page relative pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20">
        <nav aria-label="Breadcrumb" className="mb-10 flex items-center gap-1.5 text-[12px] text-white/60">
          <Link to="/" className="transition hover:text-accent">
            Home
          </Link>
          <ChevronRight className="h-3 w-3" aria-hidden="true" />
          <span className="text-white/80">{trail ?? eyebrow}</span>
        </nav>
        <span className="eyebrow-light">{eyebrow}</span>
        <h1 className="mt-4 max-w-4xl font-display text-white" style={{ fontSize: "clamp(2.6rem, 6.2vw, 5rem)", lineHeight: 0.98, letterSpacing: "-0.02em" }}>
          {title}
        </h1>
        {intro ? <div className="mt-6 max-w-2xl text-[16.5px] leading-relaxed text-white/70">{intro}</div> : null}
        {children}
      </div>
    </section>
  );
}