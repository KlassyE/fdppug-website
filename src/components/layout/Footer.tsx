import { Link } from "react-router-dom";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
import { footerNav } from "@/data/navigation";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  const range = `${site.copyrightStart}-${year}`;

  return (
    <footer className="bg-brand text-white">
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
              {site.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition hover:text-white"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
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
