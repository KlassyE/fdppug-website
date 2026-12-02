import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

const benefits = [
  "A national network of privacy and data protection practitioners",
  "Training, convenings and professional development",
  "Shared standards, practical resources and peer review",
  "A considered practitioner voice in policy and public debate",
];

export function MembershipBand() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div className="absolute inset-0 grid-lines opacity-50" aria-hidden="true" />
      <div className="container-page relative grid gap-12 py-20 md:py-24 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:gap-20">
        <Reveal>
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent/70" aria-hidden="true" />
              <span className="eyebrow-light">Membership</span>
            </div>
            <h2 className="mt-6 font-display text-white" style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.6rem)", lineHeight: 1.03 }}>
              Join Uganda&apos;s community of privacy professionals.
            </h2>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-white/65">
              Membership is open to practitioners who share a commitment to ethical data governance and to building a
              strong, credible privacy profession in Uganda.
            </p>
            <Link to="/membership" className="btn-accent mt-9">
              Membership & applications
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <ul className="divide-y divide-white/10 border-y border-white/15">
            {benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-4 py-5">
                <span className="flex-1 text-[14.5px] leading-relaxed text-white/80">{benefit}</span>
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent/80" aria-hidden="true" />
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}