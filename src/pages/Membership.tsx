import { useSearchParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { MembershipForm } from "@/components/MembershipForm";
import { Seo } from "@/components/seo/Seo";
import { membershipTiers, membershipBenefits, faqs, site } from "@/data/site";

export function Membership() {
  const [params] = useSearchParams();
  const requestedTier = params.get("tier") === "corporate" ? "corporate" : "individual";

  return (
    <>
      <Seo
        title="Membership - FDPPUG"
        description="Join the Forum for Data Protection Practitioners Uganda. Individual membership UGX 200,000 a year; corporate membership UGX 1,000,000 a year with four staff seats."
        path="/membership"
      />
      <PageHero
        eyebrow="Membership"
        title="A community dedicated to excellence in data protection and privacy."
        intro="Membership brings you into a national network of practitioners committed to competent, ethical data protection in Uganda."
        trail="Membership"
        image="/assets/hero/community.webp"
        imageAlt="FDPPUG members and partners at a data protection event."
      />

      <section className="bg-white py-16 md:py-20">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Two tiers"
              title="Choose the membership that fits."
              intro="Membership of the Forum is available in two tiers. Both run for 12 months from the date of admission."
            />
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {membershipTiers.map((tier, i) => (
              <Reveal key={tier.id} delay={0.05 * i} className="h-full">
                <div className="flex h-full flex-col border border-line p-7 sm:p-9">
                  <p className="text-[13px] font-medium text-accent-deep">{tier.name}</p>
                  <p className="mt-4 font-display text-[44px] leading-none text-ink">
                    {tier.fee}
                    <span className="ml-2 align-baseline text-[14px] font-normal text-muted">{tier.period}</span>
                  </p>
                  <p className="mt-5 text-[14.5px] leading-relaxed text-muted">{tier.audience}</p>

                  {tier.includes ? (
                    <p className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-accent-soft px-3.5 py-1.5 text-[13px] font-medium text-brand">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Includes {tier.includes.toLowerCase()}
                    </p>
                  ) : null}

                  <div className="mt-6 border-t border-line pt-5">
                    <p className="text-[12.5px] font-medium text-ink">What is required</p>
                    <ul className="mt-3 space-y-2">
                      {tier.requirements.map((item) => (
                        <li key={item} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-muted">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a href={`#apply`} className={i === 0 ? "btn-navy mt-8 w-full" : "btn-outline mt-8 w-full"}>
                    Apply as an {tier.id === "individual" ? "Individual" : "Organisation"}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="benefits" className="scroll-mt-24 border-y border-line bg-mist py-16 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Benefits at a glance"
              title="What membership gives you."
              intro="A practical comparison of the two tiers, from community access and training to regulator engagement and recognition."
            />
          </Reveal>

          <div className="mt-10 hidden overflow-x-auto border border-line bg-white md:block">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Comparison of individual and corporate membership benefits</caption>
              <thead>
                <tr className="bg-accent-soft">
                  <th scope="col" className="w-[22%] px-5 py-4 text-[12.5px] font-medium text-ink">Benefit</th>
                  <th scope="col" className="w-[39%] px-5 py-4 text-[12.5px] font-medium text-ink">Individual membership</th>
                  <th scope="col" className="w-[39%] px-5 py-4 text-[12.5px] font-medium text-ink">Corporate membership</th>
                </tr>
              </thead>
              <tbody>
                {membershipBenefits.map((row) => (
                  <tr key={row.benefit} className="border-t border-line align-top">
                    <th scope="row" className="px-5 py-4 text-[13.5px] font-medium text-ink">{row.benefit}</th>
                    <td className="px-5 py-4 text-[13.5px] leading-relaxed text-muted">{row.individual || <span className="text-muted/60">Not included</span>}</td>
                    <td className="px-5 py-4 text-[13.5px] leading-relaxed text-muted">{row.corporate}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 grid gap-4 md:hidden">
            {membershipBenefits.map((row) => (
              <div key={row.benefit} className="border border-line bg-white p-5">
                <h3 className="font-display text-[19px] text-ink">{row.benefit}</h3>
                <dl className="mt-3 space-y-3">
                  <div>
                    <dt className="text-[11.5px] font-medium text-accent-deep">Individual</dt>
                    <dd className="mt-1 text-[13.5px] leading-relaxed text-muted">{row.individual || "Not included"}</dd>
                  </div>
                  <div className="border-t border-line pt-3">
                    <dt className="text-[11.5px] font-medium text-accent-deep">Corporate</dt>
                    <dd className="mt-1 text-[13.5px] leading-relaxed text-muted">{row.corporate}</dd>
                  </div>
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionHeading eyebrow="How to become a member" title="Three steps." />
          </Reveal>
          <Reveal delay={0.05}>
            <div>
              <p className="text-[15.5px] leading-[1.8] text-muted">
                Ready to join a community dedicated to excellence in data protection and privacy? Complete the
                membership application form and your application will be considered. A member of the Forum will get in
                touch to guide you through the next steps. By becoming a member of FDPPUG, you will not only advance
                your own professional journey but also contribute to the evolution of data protection policy and
                practice across Uganda.
              </p>
              <div className="mt-8 grid gap-6 sm:grid-cols-3">
                {[
                  ["Apply", "Complete the form below and send the prepared email with your documents."],
                  ["Review", "The Membership Director reviews your application within five business days."],
                  ["Admission", "On approval, receive payment instructions, your certificate and member access."],
                ].map(([title, text]) => (
                  <div key={title} className="border-t border-line pt-4">
                    <h3 className="font-display text-[19px] text-ink">{title}</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{text}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-[12.5px] text-muted">Membership runs for 12 months from the date of admission.</p>
              <a href="#apply" className="btn-navy mt-6">
                Join us now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="apply" className="scroll-mt-24 border-t border-line bg-mist py-16 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.62fr_1.38fr] lg:gap-14">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow="Application" title="Apply for membership." />
              <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
                Thank you for your interest in joining the Forum for Data Protection Practitioners Uganda. Membership
                is available at two tiers: Individual (UGX 200,000 per year) and Corporate (UGX 1,000,000 per year,
                including four staff seats).
              </p>
              <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
                Complete this form and attach the required documents to the email it prepares. Applications are
                reviewed by the Membership Director, and a member of our team will contact you within five business
                days to guide you through payment and admission.
              </p>
              <div className="mt-7 border-t border-line pt-6">
                <p className="text-[12.5px] font-medium text-ink">Prefer email?</p>
                <a href={`mailto:${site.email}?subject=${encodeURIComponent("Membership enquiry")}`} className="mt-1 inline-flex items-center gap-2 font-display text-[22px] text-brand hover:text-navy-700">
                  {site.email}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-2 text-[12px] leading-relaxed text-muted">
                  Write to the Secretariat for the application in an alternative format.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <MembershipForm key={requestedTier} defaultTier={requestedTier} />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 md:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Questions" title="Frequently asked." />
          </Reveal>
          <Reveal delay={0.05}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
