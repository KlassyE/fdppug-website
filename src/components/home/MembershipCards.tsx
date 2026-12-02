import { Link } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { membershipTiers } from "@/data/site";

export function MembershipCards() {
  return (
    <section className="bg-white py-16 md:py-24" id="membership">
      <div className="container-page">
        <Reveal>
          <SectionHeading
            eyebrow="Membership"
            title="Join the community."
            intro="Two tiers, one purpose: a stronger, better-connected data protection profession in Uganda."
          />
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {membershipTiers.map((tier, i) => (
            <Reveal key={tier.id} delay={0.05 * i} className="h-full">
              <div className="flex h-full flex-col border border-line p-7 sm:p-9">
                <p className="text-[13px] font-medium text-accent-deep">{tier.name}</p>
                <p className="mt-4 font-display text-[42px] leading-none text-ink">
                  {tier.fee}
                  <span className="ml-2 align-baseline text-[14px] font-normal text-muted">{tier.period}</span>
                </p>
                <p className="mt-4 text-[14px] leading-relaxed text-muted">{tier.audience}</p>

                {tier.includes ? (
                  <p className="mt-4 flex items-center gap-2 text-[13.5px] text-ink">
                    <Check className="h-4 w-4 text-brand" aria-hidden="true" />
                    {tier.includes}
                  </p>
                ) : null}

                <div className="mt-auto pt-7">
                  <Link
                    to={`/membership?tier=${tier.id}#apply`}
                    className={i === 0 ? "btn-navy w-full" : "btn-outline w-full"}
                  >
                    {tier.id === "individual" ? "Join as an Individual" : "Join as an Organisation"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-[12.5px] text-muted">
          Membership runs for 12 months from the date of admission.{" "}
          <Link to="/membership#benefits" className="text-brand underline decoration-line underline-offset-4 hover:decoration-brand">
            Compare the benefits
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
