import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { mission } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function Intro() {
  return (
    <section className="border-b border-line bg-paper">
      <div className="container-page grid gap-12 py-20 md:py-24 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            <span className="eyebrow">The Forum</span>
          </div>
        </Reveal>

        <div>
          <Reveal delay={0.05}>
            <h2 className="font-display text-ink" style={{ fontSize: "clamp(1.9rem, 3.4vw, 2.9rem)", lineHeight: 1.1 }}>
              A professional home for the people who keep Uganda&apos;s data safe.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-2xl text-[16.5px] leading-[1.75] text-muted">
              FDPPUG brings together the lawyers, data protection officers, compliance leaders, technologists and
              academics who shape how personal data is handled in Uganda. We are a forum for shared standards,
              serious practice and informed public conversation — not a regulator, and not a substitute for one.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
              <div>
                <p className="eyebrow">Mission</p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{mission}</p>
              </div>
              <div className="flex flex-col justify-between gap-6">
                <p className="eyebrow">How we work</p>
                <p className="text-[15px] leading-relaxed text-ink/80">
                  Through convening, professional development, practical resources and careful contribution to policy
                  and public debate.
                </p>
                <Link to="/about" className="link-underline w-fit text-[13px] font-medium">
                  Read about the Forum
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}