import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { mission } from "@/data/site";

export function MissionStrip() {
  return (
    <section className="border-b border-line bg-white py-16 md:py-20">
      <div className="container-page grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-20">
        <Reveal>
          <div className="border-t-2 border-brand pt-5">
            <p className="eyebrow">Our mission</p>
            <p className="mt-4 text-[13.5px] leading-relaxed text-muted">
              A professional home for the people who carry data protection forward in Uganda.
            </p>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <div>
            <p className="max-w-3xl font-display text-[26px] leading-[1.35] text-ink sm:text-[32px] lg:text-[36px]">
              {mission}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-line pt-6 text-[13px] text-muted">
              <span>Practitioner-led</span>
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              <span>Multidisciplinary</span>
              <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
              <span>National in scope</span>
              <Link to="/about" className="ml-auto inline-flex items-center gap-2 font-medium text-brand hover:text-navy-700">
                About FDPPUG
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
