import { Link } from "react-router-dom";
import { Mail, MapPin } from "lucide-react";
import { footerNav } from "@/data/navigation";
import { site } from "@/data/site";

function SocialIcon({ name, className }: { name: "linkedin" | "x"; className?: string }) {
  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const range = `${site.copyrightStart}-${year}`;

  return (
    <footer className="footer-gradient text-white">
      <div className="container-page pb-10 pt-14 sm:pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1.4fr] lg:gap-20">
          <div>
            <Link to="/" aria-label={`${site.name} - home`} className="inline-block">
              <img
                src="/assets/logo/fdppug-mark.png"
                alt={site.name}
                className="h-11 w-auto brightness-0 invert"
                width="385"
                height="138"
              />
            </Link>
            <p className="mt-6 max-w-md text-[14px] leading-relaxed text-white/80">
              FDPPUG is an association bringing together data protection and privacy practitioners in Uganda to
              enhance knowledge sharing, capacity building, research collaboration and awareness.
            </p>

            <div className="mt-7 space-y-3 text-[13px] text-white/80">
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-white/60" aria-hidden="true" />
                <span>
                  {site.address.line1}, {site.address.line2}, {site.address.city}, {site.address.country}
                </span>
              </p>
              <p className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-white/60" aria-hidden="true" />
                <a href={`mailto:${site.email}`} className="transition hover:text-white">
                  {site.email}
                </a>
              </p>
            </div>

            <div className="mt-7 flex items-center gap-3">
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${site.shortName} on ${social.label}`}
                  title={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 text-white/85 transition hover:border-white hover:bg-white hover:text-brand"
                >
                  <SocialIcon name={social.icon} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerNav.map((column) => (
              <div key={column.heading}>
                <h2 className="text-[13px] font-medium text-white">{column.heading}</h2>
                <ul className="mt-4 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link to={link.href} className="text-[13px] text-white/75 transition hover:text-white">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                  {column.heading === "Useful links" ? (
                    <li>
                      <button
                        type="button"
                        onClick={() => window.dispatchEvent(new Event("fdppug:cookie-preferences"))}
                        className="text-left text-[13px] text-white/75 transition hover:text-white"
                      >
                        Cookie Preferences
                      </button>
                    </li>
                  ) : null}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-white/20 pt-6">
          <div className="flex flex-col gap-4 text-[12px] text-white/70 lg:flex-row lg:items-center lg:justify-between">
            <p>
              © {range} {site.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link to="/privacy" className="transition hover:text-white">
                Privacy Notice
              </Link>
              <Link to="/cookies" className="transition hover:text-white">
                Cookies Policy
              </Link>
            </div>
          </div>
          <p className="mt-4 text-[12px] text-white/60">
            {site.hours}. A professional forum, not a regulator.
          </p>
        </div>
      </div>
    </footer>
  );
}
