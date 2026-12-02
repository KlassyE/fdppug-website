import { Mail, MapPin, ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { Seo } from "@/components/seo/Seo";
import { site } from "@/data/site";

const routes = [
  { topic: "Membership", text: "Applications, categories, eligibility and the review process.", subject: "Membership enquiry" },
  { topic: "Events & training", text: "Registration interest, speaking, hosting or programme questions.", subject: "Events enquiry" },
  { topic: "Media", text: "Comment, interviews and requests for a practitioner perspective.", subject: "Media enquiry" },
  { topic: "Partnership", text: "Institutional collaboration, training partnerships and support.", subject: "Partnership enquiry" },
];

export function Contact() {
  return (
    <>
      <Seo
        title="Contact — FDPPUG"
        description="Contact the Forum for Data Protection Practitioners Uganda for membership, events, media and partnership enquiries."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact"
        title="Write to the Secretariat."
        intro="The Forum corresponds by email. Use the form or write directly — whichever suits you."
      />

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div>
              <p className="eyebrow">Direct correspondence</p>
              <a
                href={`mailto:${site.email}`}
                className="mt-4 inline-flex items-start gap-3 font-display text-[26px] leading-tight text-ink transition hover:text-brand sm:text-[32px]"
              >
                <Mail className="mt-2 h-5 w-5 shrink-0 text-accent-deep" aria-hidden="true" />
                {site.email}
              </a>

              <div className="mt-8 flex items-start gap-3 border-t border-line pt-6">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-deep" aria-hidden="true" />
                <div>
                  <p className="text-[12px] text-muted">Location</p>
                  <p className="mt-1 text-[15px] text-ink">Kampala, Uganda</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted">
                    The Forum corresponds by email. A public walk-in office is not listed.
                  </p>
                </div>
              </div>

              <div className="mt-8 border-t border-line pt-6">
                <p className="text-[12px] text-muted">Before you write</p>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  Please do not send sensitive personal data or documents in an initial email. The Secretariat will
                  tell you if anything further is required.
                </p>
              </div>

              <div className="mt-8 border-t border-line pt-6">
                <p className="text-[12px] text-muted">Social channels</p>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">
                  Verified social media accounts will be published here once confirmed by the Secretariat.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.06}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-white py-16 md:py-20">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Routing" title="What are you writing about?" />
          </Reveal>
          <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2">
            {routes.map((route, i) => (
              <Reveal key={route.topic} delay={0.03 * i} className="h-full">
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(route.subject)}`}
                  className="group flex h-full items-start justify-between gap-4 bg-white p-6 transition hover:bg-paper"
                >
                  <div>
                    <h3 className="font-display text-[22px] text-ink">{route.topic}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{route.text}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/25 transition group-hover:text-accent-deep" aria-hidden="true" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}