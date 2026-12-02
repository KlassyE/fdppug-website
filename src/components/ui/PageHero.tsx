import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  trail?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  children?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  intro,
  trail,
  image,
  imageAlt = "",
  imagePosition = "center 15%",
  children,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden bg-brand text-white">
      {image ? (
        <>
          <img src={image} alt={imageAlt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: imagePosition }} loading="eager" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#093d65]/90 via-[#0b4a7b]/85 to-[#0f609f]/65" aria-hidden="true" />
        </>
      ) : null}
      <div className="container-page relative flex min-h-[340px] flex-col justify-center pb-14 pt-10 sm:min-h-[380px] sm:pb-16 sm:pt-12 lg:min-h-[440px] lg:pb-20 lg:pt-14">
        <nav aria-label="Breadcrumb" className="mb-9 flex items-center gap-1.5 text-[12.5px] text-white/70">
          <Link to="/" className="transition hover:text-white">
            Home
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="text-white/90">{trail ?? eyebrow}</span>
        </nav>
        <span className="eyebrow-light">{eyebrow}</span>
        <h1
          className="mt-4 max-w-4xl font-display font-medium text-white"
          style={{ fontSize: "clamp(2.35rem, 5.4vw, 4.4rem)", lineHeight: 1.02, letterSpacing: "-0.022em" }}
        >
          {title}
        </h1>
        {intro ? <div className="mt-5 max-w-2xl text-[16.5px] leading-relaxed text-white/85">{intro}</div> : null}
        {children}
      </div>
    </section>
  );
}
