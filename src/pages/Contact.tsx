import { ArrowUpRight, Clock, Mail, MapPin } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { ContactForm } from "@/components/ContactForm";
import { Seo } from "@/components/seo/Seo";
import { site } from "@/data/site";

const routes = [
  { topic: "Membership", text: "Applications, tiers, the benefits matrix and the review process.", subject: "Membership enquiry" },
  { topic: "Events", text: "Attendance, speaking, hosting or programme questions.", subject: "Events enquiry" },
  { topic: "Media", text: "Comment, interviews and requests for a practitioner perspective.", subject: "Media enquiry" },
  { topic: "Partnership", text: "Institutional collaboration, training partnerships and support.", subject: "Partnership enquiry" },
];

export function Contact() {
  return (
    <>
      <Seo
        title="Contact Us - FDPPUG"
        description="Contact the Forum for Data Protection Practitioners Uganda: privacy@fdppug.org, 7th Floor Rumee Towers, Plot 19 Lumumba Avenue, Kampala."
        path="/contact"
      />
      <PageHero
        eyebrow="Contact Us"
        title="Talk to the Secretariat."
        intro="We value your feedback and enquiries. The Forum is here to help with questions about data privacy, governance, membership and our work."
        trail="Contact Us"
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <div>
              <p className="eyebrow">Get in touch</p>
              <p className="mt-4 max-w-md text-[15px] leading-[1.8] text-muted">
                At the Forum for Data Protection Practitioners Uganda, we are dedicated to assisting you with any
                questions or concerns regarding data privacy, governance or membership. Your input helps us strengthen
                our community and initiatives.
              </p>

              <div className="mt-8 space-y-6 border-t border-line pt-6">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <p className="text-[12.5px] font-medium text-ink">Office</p>
                    <p className="mt-1 text-[14.5px] leading-relaxed text-muted">
                      {site.address.line1}
                      <br />
                      {site.address.line2}
                      <br />
                      {site.address.city}, {site.address.country}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-line pt-5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <p className="text-[12.5px] font-medium text-ink">Email</p>
                    <a href={`mailto:${site.email}`} className="mt-1 inline-block text-[15px] text-brand hover:text-navy-700">
                      {site.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-line pt-5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
                  <div>
                    <p className="text-[12.5px] font-medium text-ink">Business hours</p>
                    <p className="mt-1 text-[14.5px] text-muted">{site.hours}</p>
                  </div>
                </div>

                <div className="border-t border-line pt-5">
                  <p className="text-[12.5px] font-medium text-ink">Follow the Forum</p>
                  <div className="mt-2 flex flex-wrap gap-4">
                    {site.socials.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[13.5px] text-brand hover:text-navy-700"
                      >
                        {social.label}
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <p className="mt-8 text-[12px] leading-relaxed text-muted">
                Please do not send sensitive personal data or identity documents in an initial email. The Secretariat
                will tell you if anything further is required.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <ContactForm />
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-mist py-14 md:py-16">
        <div className="container-page">
          <Reveal>
            <SectionHeading eyebrow="Routing" title="What are you writing about?" />
          </Reveal>
          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
            {routes.map((route, i) => (
              <Reveal key={route.topic} delay={0.03 * i} className="h-full">
                <a
                  href={`mailto:${site.email}?subject=${encodeURIComponent(route.subject)}`}
                  className="group flex h-full items-start justify-between gap-4 bg-white p-6 transition hover:bg-accent-soft"
                >
                  <div>
                    <h3 className="font-display text-[20px] text-ink">{route.topic}</h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{route.text}</p>
                  </div>
                  <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-ink/25 transition group-hover:text-brand" aria-hidden="true" />
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
