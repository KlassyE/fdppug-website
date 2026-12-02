import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { MembershipForm } from "@/components/MembershipForm";
import { Seo } from "@/components/seo/Seo";
import { membershipCategories, faqs, site } from "@/data/site";
import { ArrowRight } from "lucide-react";

const benefits = [
  { title: "A national network", text: "Connect with privacy lawyers, data protection officers, compliance leaders and academics across Uganda." },
  { title: "Professional development", text: "Take part in training workshops, forums and symposia designed around the realities of practice." },
  { title: "Shared standards", text: "Contribute to a common understanding of competent, ethical data protection practice." },
  { title: "Practical resources", text: "Use briefings, reference material and member assets as the Forum's library develops." },
  { title: "Policy engagement", text: "Help shape informed, practitioner-led contributions to policy and public debate." },
  { title: "Professional visibility", text: "Be part of a credible national voice for the data protection profession in Uganda." },
];

const eligibility = [
  {
    title: "Legal excellence",
    text: "Licensed lawyers or legal consultants with a proven track record in technology, privacy or regulatory law within East Africa.",
  },
  {
    title: "Technical expertise",
    text: "IT security specialists and data protection officers currently managing privacy frameworks for recognised organisations.",
  },
  {
    title: "Professional commitment",
    text: "A formal commitment to uphold the Forum's standards and actively contribute to the advancement of privacy rights in Uganda.",
  },
];

const steps = [
  { title: "Prepare your application", text: "Complete the application form with your professional details, category and areas of interest." },
  { title: "Send it from your email", text: "The form prepares an email in your own email application. Review it and send it to the Secretariat." },
  { title: "Rolling review", text: "The Secretariat reviews applications on a rolling basis and will contact you about the outcome and next steps." },
];

export function Membership() {
  return (
    <>
      <Seo
        title="Membership — FDPPUG"
        description="Join the Forum for Data Protection Practitioners Uganda. Membership categories, benefits, eligibility and the application pathway."
        path="/membership"
      />
      <PageHero
        eyebrow="Membership"
        title="Join a profession that is still being built."
        intro="Membership brings you into a national network of practitioners committed to competent, ethical data protection in Uganda."
      />

      <section className="bg-paper py-20 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow="Why join"
              title="What membership is for."
              intro="The Forum is only as useful as the practitioners in it. Membership is designed around the work you actually do."
            />
          </Reveal>
          <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, i) => (
              <Reveal key={benefit.title} delay={0.03 * i} className="h-full">
                <div className="h-full bg-white p-7">
                  <h3 className="mt-4 font-display text-[23px] text-ink">{benefit.title}</h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">{benefit.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-white py-20 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Categories" title="Who membership is for." />
          </Reveal>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {membershipCategories.map((category, i) => (
              <Reveal key={category.id} delay={0.04 * i} className="h-full">
                <div className="flex h-full flex-col justify-between border border-line p-7">
                  <div>
                    <h3 className="font-display text-[26px] text-ink">{category.title}</h3>
                    <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{category.description}</p>
                  </div>
                  <p className="mt-6 border-t border-line pt-4 text-[12px] leading-relaxed text-muted">
                    {category.suitedTo}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-10 border-t border-line pt-10 lg:grid-cols-[0.35fr_1fr] lg:gap-16">
            <Reveal>
              <h3 className="font-display text-[26px] text-ink">Eligibility</h3>
              <p className="mt-3 text-[14px] leading-relaxed text-muted">
                Applicants should be able to demonstrate relevant professional experience and a genuine commitment to
                the Forum&apos;s standards.
              </p>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-3">
              {eligibility.map((item, i) => (
                <Reveal key={item.title} delay={0.04 * i}>
                  <div className="border-t border-accent pt-5">
                      <h4 className="mt-2 font-display text-[20px] text-ink">{item.title}</h4>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{item.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <p className="mt-10 max-w-2xl border-l-2 border-line pl-4 text-[12.5px] leading-relaxed text-muted">
            A public fee schedule has not been published. Any subscription or contribution is confirmed by the
            Secretariat before an application is completed.
          </p>
        </div>
      </section>

      <section className="bg-mist py-20 md:py-24">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Application" title="Three steps, no account required." />
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={0.05 * i}>
                <div className="border-t border-ink/20 pt-6">
                  <h3 className="mt-3 font-display text-[24px] text-ink">{step.title}</h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="apply" className="scroll-mt-24 bg-white py-20 md:py-24">
        <div className="container-page grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <SectionHeading eyebrow="Apply" title="Application form." />
              <p className="mt-5 text-[15px] leading-relaxed text-muted">
                Complete the form and it will prepare an email, addressed to the Secretariat, containing your
                application. You send it from your own email account. Nothing is stored on this website.
              </p>
              <div className="mt-8 border-t border-line pt-6">
                <p className="eyebrow">Prefer email?</p>
                <a href={`mailto:${site.email}?subject=${encodeURIComponent("Membership enquiry")}`} className="mt-2 inline-flex items-center gap-2 font-display text-[22px] text-ink transition hover:text-brand">
                  {site.email}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-3 text-[12px] leading-relaxed text-muted">
                  Write to the Secretariat for the application process in an alternative format.
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.06}>
            <MembershipForm />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-paper py-20 md:py-24">
        <div className="container-page grid gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-20">
          <Reveal>
            <SectionHeading eyebrow="Questions" title="Frequently asked." />
          </Reveal>
          <Reveal delay={0.06}>
            <Accordion items={faqs} />
          </Reveal>
        </div>
      </section>
    </>
  );
}