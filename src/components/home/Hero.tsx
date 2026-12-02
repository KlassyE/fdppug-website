import { Link } from "react-router-dom";
import { ArrowRight, ArrowDown } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="container-page relative grid items-center gap-14 pb-16 pt-14 md:pb-20 md:pt-20 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-24 lg:pt-24">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3">
            <span className="eyebrow-light">Forum for Data Protection Practitioners — Uganda</span>
          </div>

          <h1 className="mt-7 font-display text-white" style={{ fontSize: "clamp(3rem, 7.2vw, 5.6rem)", lineHeight: 0.96, letterSpacing: "-0.025em" }}>
            Safeguarding privacy.
            <br />
            <span className="  text-accent-soft">Strengthening trust.</span>
          </h1>

          <p className="mt-7 max-w-xl text-[16.5px] leading-relaxed text-white/70">
            A national forum for privacy professionals, legal experts and advocates advancing ethical data
            governance and digital rights in Uganda.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link to="/membership" className="btn-accent">
              Become a member
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/about" className="btn-outline-light">
              Explore the Forum
            </Link>
          </div>

          <dl className="mt-12 max-w-lg sm:grid sm:grid-cols-3 sm:gap-6">
            {[
              ["Practitioner-led", "By working professionals"],
              ["National", "Uganda-wide perspective"],
              ["Public interest", "Privacy as a right"],
            ].map(([term, detail]) => (
              <div
                key={term}
                className="flex items-baseline justify-between gap-4 py-3 sm:block sm:py-0"
              >
                <dt className="text-[12px] text-accent">{term}</dt>
                <dd className="text-right text-[12.5px] leading-snug text-white/50 sm:mt-1.5 sm:text-left">{detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-[420px] lg:mx-0 lg:ml-auto">
          <figure className="relative overflow-hidden bg-navy-800">
            <img
              src="/assets/general/44b3e14e0ada49a2bf5c84cc765a09de.jpg"
              alt="FDPPUG artwork on data protection and digital rights"
              className="aspect-[4/5] w-full object-cover"
              width="760"
              height="793"
            />
            <figcaption className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-4 bg-gradient-to-t from-navy/90 to-transparent px-5 pb-4 pt-16">
              <span className="text-[12px] text-white/70">Kampala · Uganda</span>
              <ArrowDown className="h-4 w-4 text-accent" aria-hidden="true" />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
