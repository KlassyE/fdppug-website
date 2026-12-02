import { Link } from "react-router-dom";
import { ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/data/site";
import { Reveal } from "@/components/ui/Reveal";

export function Correspondence() {
  return (
    <section className="border-t border-line bg-paper">
      <div className="container-page grid gap-12 py-16 md:py-20 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <Reveal>
          <div>
            <div className="flex items-center gap-3">
              <Mail className="h-4 w-4 text-accent-deep" aria-hidden="true" />
              <span className="eyebrow">Correspondence</span>
            </div>
            <h2 className="mt-4 font-display text-3xl text-ink sm:text-[38px]">Write to the Secretariat.</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
              For membership, events, partnership or media enquiries, email the Forum and the Secretariat will respond
              directly.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-7 inline-flex items-center gap-3 border-b border-ink/20 pb-2 font-display text-[24px] text-ink transition hover:border-accent hover:text-brand sm:text-[28px]"
            >
              {site.email}
              <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="border border-line bg-white p-7 sm:p-8">
            <p className="eyebrow">Stay informed</p>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              This website keeps no mailing list. To receive Forum notices, send a short email asking to be added to
              the Secretariat&apos;s correspondence.
            </p>
            <a
              href={`mailto:${site.email}?subject=${encodeURIComponent("Request: FDPPUG notices")}`}
              className="btn-outline mt-6 w-full sm:w-auto"
            >
              Request Forum notices
            </a>
            <p className="mt-5 text-[11.5px] leading-relaxed text-muted">
              Your email address is used only for Forum correspondence. You can ask to be removed at any time. See our{" "}
              <Link to="/privacy" className="underline underline-offset-2 hover:text-ink">
                privacy notice
              </Link>
              .
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}