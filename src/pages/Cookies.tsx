import { PageHero } from "@/components/ui/PageHero";
import { Seo } from "@/components/seo/Seo";
import { site } from "@/data/site";

const rows = [
  {
    category: "Necessary",
    purpose: "Essential for the site to function: consent preferences, form submission, security.",
    examples: "Session cookie, consent cookie",
    consent: "No - always active",
  },
  {
    category: "Functional",
    purpose: "Remember your preferences and enable features such as social sharing and feedback.",
    examples: "Language preference, social share cookie",
    consent: "Yes",
  },
  {
    category: "Analytical",
    purpose: "Help us understand how visitors use the site (pages visited, bounce rate, traffic source).",
    examples: "Google Analytics, where enabled",
    consent: "Yes",
  },
  {
    category: "Performance",
    purpose: "Help us analyse key indicators to improve the user experience.",
    examples: "Performance monitoring tool, where enabled",
    consent: "Yes",
  },
  {
    category: "Advertisement",
    purpose: "Used to deliver relevant advertisements and measure campaign effectiveness.",
    examples: "Meta Pixel or Google Ads, where enabled",
    consent: "Yes",
  },
];

export function Cookies() {
  return (
    <>
      <Seo
        title="Cookie Notice - FDPPUG"
        description="How FDPPUG uses cookies and similar technologies, and how to control them."
        path="/cookies"
      />
      <PageHero
        eyebrow="Cookie Notice"
        title="Cookies, and how to control them."
        intro="What cookies are, which categories this site recognises, and how to change your preferences at any time."
        trail="Cookie Notice"
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-page max-w-4xl">
          <p className="text-[12.5px] text-muted">Last updated: 1 December 2026</p>

          <div className="prose-editorial mt-8 max-w-3xl text-[16px]">
            <p>
              This notice explains how FDPPUG uses cookies and similar technologies on our website, and how you can
              control them.
            </p>
            <h2 className="pt-2 font-display text-[26px] text-ink">What are cookies?</h2>
            <p>
              Cookies are small text files placed on your device when you visit a website. They help the site function,
              remember your preferences, and understand how visitors use the site.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto border border-line">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Cookie categories used or recognised by this website</caption>
              <thead>
                <tr className="bg-accent-soft">
                  <th scope="col" className="px-4 py-3 text-[12.5px] font-medium text-ink">Category</th>
                  <th scope="col" className="px-4 py-3 text-[12.5px] font-medium text-ink">Purpose</th>
                  <th scope="col" className="px-4 py-3 text-[12.5px] font-medium text-ink">Examples</th>
                  <th scope="col" className="px-4 py-3 text-[12.5px] font-medium text-ink">Consent required?</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row) => (
                  <tr key={row.category} className="border-t border-line align-top">
                    <th scope="row" className="whitespace-nowrap px-4 py-3 text-[13px] font-medium text-ink">{row.category}</th>
                    <td className="px-4 py-3 text-[13px] leading-relaxed text-muted">{row.purpose}</td>
                    <td className="px-4 py-3 text-[13px] leading-relaxed text-muted">{row.examples}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-[13px] text-muted">{row.consent}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-10 space-y-8">
            <div className="border-t border-line pt-6">
              <h2 className="font-display text-[24px] text-ink">Managing cookies</h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-muted">
                When you first visit our site, a banner allows you to accept, reject or customise cookies by category.
                You can change your preferences at any time using the button below, or through the Cookie Preferences
                link in the footer. You can also control cookies through your browser settings; disabling necessary
                cookies may affect site functionality.
              </p>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("fdppug:cookie-preferences"))}
                className="btn-navy mt-5"
              >
                Manage cookie preferences
              </button>
            </div>

            <div className="border-t border-line pt-6">
              <h2 className="font-display text-[24px] text-ink">Third-party cookies</h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-muted">
                Some cookies are set by third parties, such as analytics providers, where those services are enabled.
                We do not control these cookies; please refer to the relevant third party&apos;s privacy notice.
              </p>
            </div>

            <div className="border-t border-line pt-6">
              <h2 className="font-display text-[24px] text-ink">Changes to this notice</h2>
              <p className="mt-3 text-[15px] leading-[1.8] text-muted">
                We may update this notice from time to time. The latest version will always be available on this page.
              </p>
            </div>

            <div className="border border-line bg-mist p-6">
              <h2 className="font-display text-[22px] text-ink">Contact us</h2>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">
                Questions about cookies? Email{" "}
                <a href={`mailto:${site.email}`} className="text-brand underline decoration-line underline-offset-4 hover:decoration-brand">
                  {site.email}
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
