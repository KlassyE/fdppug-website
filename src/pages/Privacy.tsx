import { PageHero } from "@/components/ui/PageHero";
import { Seo } from "@/components/seo/Seo";
import { site } from "@/data/site";

const sections = [
  {
    title: "Scope",
    body: [
      "This notice explains how the Forum for Data Protection Practitioners Uganda (FDPPUG) handles information in connection with this website and correspondence sent to the Secretariat.",
      "It does not describe the internal data processing of FDPPUG member organisations, which are responsible for their own privacy notices.",
    ],
  },
  {
    title: "What this website does not do",
    body: [
      "This website does not create accounts, store form submissions, set advertising cookies, run analytics or tracking scripts, or build profiles of visitors.",
      "It does not ask you for payment details or identity documents.",
    ],
  },
  {
    title: "Forms and email",
    body: [
      "The membership and contact forms on this website do not submit data to a server. When you complete a form, your browser prepares an email addressed to the Secretariat and opens your own email application. You decide whether to send it.",
      "If you send an email, the Secretariat receives your email address and the information you choose to include. That information is used to respond to your enquiry or process your membership application, and for Forum communications where you have asked for them.",
    ],
  },
  {
    title: "Lawful basis and purpose",
    body: [
      "The Secretariat processes correspondence on the basis of your consent when you send it, and for its legitimate interests in administering the Forum, responding to enquiries and communicating with members and practitioners.",
      "Personal data is not sold, rented or shared for third-party marketing.",
    ],
  },
  {
    title: "Retention",
    body: [
      "Correspondence and membership information are kept only for as long as needed for the purpose for which they were provided, or as required by applicable law. You may ask for your information to be deleted where there is no continuing obligation to retain it.",
    ],
  },
  {
    title: "Your rights",
    body: [
      "Under the Data Protection and Privacy Act, Cap. 97, you may have rights to be informed, to access your personal data, to request correction or deletion, to object to processing, and to complain to the Personal Data Protection Office.",
      "To exercise a right, write to the Secretariat at the address below. You may also contact the Personal Data Protection Office, Uganda's data protection regulator.",
    ],
  },
  {
    title: "Security and external links",
    body: [
      "The Secretariat takes reasonable steps to protect information sent to it. Email is not a perfectly secure medium, so please do not send sensitive personal data or confidential documents in an initial email.",
      "This website links to external websites, including those of public institutions. Those websites have their own privacy practices, which FDPPUG does not control.",
    ],
  },
  {
    title: "Changes",
    body: [
      "This notice is reviewed as the Forum's practices develop. The current version applies from the date shown on this page.",
    ],
  },
];

export function Privacy() {
  return (
    <>
      <Seo
        title="Privacy notice — FDPPUG"
        description="How FDPPUG handles information in connection with this website and correspondence with the Secretariat."
        path="/privacy"
      />
      <PageHero
        eyebrow="Privacy notice"
        title="How this website and the Secretariat handle information."
        intro="A plain account of what this site does, what it does not do, and how to exercise your rights."
      />

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page max-w-3xl">
          <p className="text-[12px] text-muted">Last updated: December 2026</p>

          <div className="mt-10 space-y-10">
            {sections.map((section) => (
              <div key={section.title} className="border-t border-line pt-6">
                <div>
                  <h2 className="font-display text-[26px] text-ink">{section.title}</h2>
                </div>
                <div className="mt-3 space-y-3 pl-0 text-[15px] leading-[1.75] text-muted">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 border border-line bg-white p-7">
            <p className="eyebrow">Contact</p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Questions about this notice, or requests relating to your personal data, may be sent to the Secretariat:
            </p>
            <a href={`mailto:${site.email}`} className="mt-3 inline-block font-display text-[24px] text-ink hover:text-brand">
              {site.email}
            </a>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">
              You may also contact the{" "}
              <a
                href="https://pdpo.go.ug/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-brand underline decoration-line underline-offset-4 hover:decoration-brand"
              >
                Personal Data Protection Office
              </a>
              , Uganda&apos;s data protection regulator.
            </p>
          </div>

          <p className="mt-8 text-[12px] leading-relaxed text-muted">
            This notice describes the Forum&apos;s current public-facing practice. It is not legal advice and does not
            constitute a certification of compliance by any organisation. FDPPUG reviews its practices with the
            Secretariat as the Forum develops.
          </p>
        </div>
      </section>
    </>
  );
}