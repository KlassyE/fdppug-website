import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { footerNav } from "@/data/navigation";
import { site } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();
  const range = `${site.copyrightStart}–${year}`;

  return (
    <footer className="bg-navy text-white">
      <div className="container-page pb-10 pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:gap-20">
          <div>
            <Link to="/" aria-label={`${site.name} — home`} className="inline-block">
              <img
                src="/assets/logo/fdppug-mark.png"
                alt={site.name}
                className="h-10 w-auto brightness-0 invert opacity-90"
                width="385"
                height="138"
              />
            </Link>
            <p className="mt-8 max-w-md font-display text-[30px] leading-[1.15] text-white sm:text-[36px]">
              Safeguarding privacy.
              <br />
              Strengthening trust.
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-8 inline-flex items-center gap-2 border-b border-accent/50 pb-1 text-[12px] text-accent transition hover:border-accent"
            >
              {site.email}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:justify-items-end">
            {footerNav.map((col) => (
              <div key={col.heading}>
                <h2 className="text-[12px] text-white/65">{col.heading}</h2>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link to={link.href} className="text-[13.5px] text-white/75 transition hover:text-accent">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-3 text-[11.5px] text-white/60 sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {range} {site.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span>Kampala, Uganda</span>
              <Link to="/privacy" className="transition hover:text-white">
                Privacy notice
              </Link>
              <span className="hidden sm:inline">A professional forum, not a regulator</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}