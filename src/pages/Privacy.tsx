import { Link } from "react-router-dom";
import { PageHero } from "@/components/ui/PageHero";
import { Seo } from "@/components/seo/Seo";
import { site } from "@/data/site";

const sections = [
  {
    title: "Who we are",
    body: [
      "The Forum for Data Protection Practitioners Uganda (FDPPUG) is committed to protecting your privacy. This notice explains how we collect, use, store and protect your personal data when you visit our website, apply for membership, or interact with us.",
      "FDPPUG is a membership association for data protection and privacy practitioners in Uganda, registered at URSB as a company limited by guarantee. For the purposes of the Data Protection and Privacy Act, Cap 97, FDPPUG is the data controller for the personal data described in this notice and registered with the Personal Data Protection Office.",
    ],
  },
  {
    title: "What personal data we collect",
    body: [
      "Identity and contact data: name, email, phone, postal address. Professional data: CV, qualifications, certifications, employer, job title. Membership data: application details, motivation statement, payment records, membership status. Corporate data: company profile, resolution, nominated representative details. Website data: IP address, browser type, pages visited and cookie data, as described in the Cookie Notice. Communications: messages sent through our contact form or by email.",
    ],
  },
  {
    title: "Why we collect it and our lawful basis",
    body: [
      "To assess membership applications and administer membership (performance of a contract); to communicate with members about events, training and resources (performance of a contract or legitimate interest); to publish institutional recognition (consent); to respond to enquiries (legitimate interest); to comply with legal and regulatory obligations (legal obligation); to improve our website and services (legitimate interest).",
    ],
  },
  {
    title: "Who we share data with",
    body: [
      "We do not sell personal data. We may share data with service providers who support our operations, such as website hosting, payment processing, email delivery and member group platforms, under appropriate safeguards; partners and regulators where necessary and lawful; and authorities where required by law.",
    ],
  },
  {
    title: "International transfers",
    body: [
      "Where personal data is transferred outside Uganda, we will ensure appropriate safeguards are in place in accordance with the Data Protection and Privacy Act, Cap 97 and consent from the data subject.",
    ],
  },
  {
    title: "How long we keep data",
    body: [
      "We retain personal data only as long as necessary for the purposes above, and in accordance with our retention schedule. Membership records are retained for five years after membership ends.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "Under the Data Protection and Privacy Act, Cap 97, you have the right to access your personal data; correct inaccurate data; request deletion where applicable; object to or restrict processing; withdraw consent where processing is based on consent; and lodge a complaint with the Personal Data Protection Office. To exercise these rights, contact us at privacy@fdppug.org.",
    ],
  },
  {
    title: "Security",
    body: [
      "We implement appropriate technical and organisational measures to protect personal data against unauthorised access, loss or misuse.",
    ],
  },
  {
    title: "Changes to this notice",
    body: [
      "We may update this notice from time to time. The latest version will always be available on this page.",
    ],
  },
];

export function Privacy() {
  return (
    <>
      <Seo
        title="Privacy Notice - FDPPUG"
        description="How FDPPUG collects, uses, stores and protects personal data when you visit this website, apply for membership or contact the Secretariat."
        path="/privacy"
      />
      <PageHero
        eyebrow="Privacy Notice"
        title="How we handle personal data."
        intro="This notice explains how FDPPUG collects, uses, stores and protects your personal data."
        trail="Privacy Notice"
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-page max-w-4xl">
          <p className="text-[12.5px] text-muted">Last updated: 1 December 2026</p>

          <div className="mt-9 space-y-9">
            {sections.map((section) => (
              <div key={section.title} className="border-t border-line pt-6">
                <h2 className="font-display text-[24px] leading-snug text-ink sm:text-[26px]">{section.title}</h2>
                <div className="mt-3 space-y-3 text-[15px] leading-[1.8] text-muted">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}

            <div className="border-t border-line pt-6">
              <h2 className="font-display text-[24px] leading-snug text-ink sm:text-[26px]">Contact us</h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-muted">
                Forum for Data Protection Practitioners Uganda, {site.address.line1}, {site.address.line2},{" "}
                {site.address.city}.
              </p>
              <p className="mt-2 text-[15px] leading-[1.8] text-muted">
                Email:{" "}
                <a href={`mailto:${site.email}`} className="text-brand underline decoration-line underline-offset-4 hover:decoration-brand">
                  {site.email}
                </a>
                . Business hours: {site.hours}.
              </p>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap gap-4 border-t border-line pt-6 text-[13px]">
            <Link to="/cookies" className="text-brand underline decoration-line underline-offset-4 hover:decoration-brand">
              Read the Cookie Notice
            </Link>
            <a
              href="https://pdpo.go.ug/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand underline decoration-line underline-offset-4 hover:decoration-brand"
            >
              Personal Data Protection Office
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
