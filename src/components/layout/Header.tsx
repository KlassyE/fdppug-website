import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { primaryNav } from "@/data/navigation";
import { site } from "@/data/site";
import { cn } from "@/utils/cn";
import type { NavItem } from "@/types";

function isActivePath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

function DesktopItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const active = item.children ? item.children.some((c) => isActivePath(pathname, c.href)) : isActivePath(pathname, item.href);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  if (!item.children) {
    return (
      <li>
        <NavLink
          to={item.href}
          className={cn(
            "nav-link relative py-3 text-[12px] font-medium transition",
            active ? "text-ink" : "text-ink/65 hover:text-ink"
          )}
        >
          {item.label}
          <span
            className={cn(
              "absolute -bottom-px left-0 h-px bg-accent transition-all duration-300",
              active ? "w-full" : "w-0"
            )}
            aria-hidden="true"
          />
        </NavLink>
      </li>
    );
  }

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        className={cn(
          "flex items-center gap-1.5 py-3 text-[12px] font-medium transition",
          active || open ? "text-ink" : "text-ink/65 hover:text-ink"
        )}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
      >
        {item.label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")} aria-hidden="true" />
      </button>
      <div
        className={cn(
          "absolute left-1/2 top-full z-50 w-[320px] -translate-x-1/2 pt-3 transition duration-200",
          open ? "pointer-events-auto visible translate-y-0 opacity-100" : "pointer-events-none invisible -translate-y-1 opacity-0"
        )}
      >
        <div className="overflow-hidden rounded-sm border border-line bg-white shadow-xl shadow-navy/5">
          {item.children.map((child) => (
            <Link
              key={child.href}
              to={child.href}
              onClick={() => setOpen(false)}
              className="group block border-b border-line/70 px-5 py-4 last:border-0 hover:bg-mist"
            >
              <span className="flex items-center justify-between text-[13px] font-medium text-ink">
                {child.label}
                <ArrowUpRight className="h-3.5 w-3.5 text-ink/30 transition group-hover:text-accent-deep" aria-hidden="true" />
              </span>
              {child.description ? <span className="mt-1 block text-xs leading-relaxed text-muted">{child.description}</span> : null}
            </Link>
          ))}
        </div>
      </div>
    </li>
  );
}

export function Header() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="hidden bg-ink text-white/60 md:block">
        <div className="container-page flex h-9 items-center justify-between text-[12px]">
          <span>{site.tagline}</span>
          <a href={`mailto:${site.email}`} className="transition hover:text-accent">
            {site.email}
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur">
        <div className="container-page flex h-[72px] items-center justify-between gap-6">
          <Link to="/" aria-label={`${site.name} — home`} className="flex shrink-0 items-center">
            <img src="/assets/logo/fdppug-mark.png" alt="" className="h-[38px] w-auto" width="385" height="138" />
            <span className="sr-only">{site.name}</span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {primaryNav.map((item) => (
                <DesktopItem key={item.label} item={item} pathname={pathname} />
              ))}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <Link to="/membership" className="btn-accent !px-5 !py-2.5">
              Join the Forum
            </Link>
          </div>

          <button
            type="button"
            className="flex items-center gap-2 text-[12px] font-medium text-ink lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen(true)}
          >
            Menu
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={cn(
          "fixed inset-0 z-[60] flex flex-col bg-navy text-white transition duration-300 lg:hidden",
          mobileOpen ? "visible opacity-100" : "invisible opacity-0"
        )}
        aria-hidden={!mobileOpen}
      >
        <div className="flex h-[72px] items-center justify-between border-b border-white/10 px-5">
          <span className="font-display text-2xl tracking-wide text-white">FDPPUG</span>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 text-[12px] text-white/70 hover:text-white"
            aria-label="Close menu"
          >
            Close
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-8">
          <ul className="space-y-1">
            {primaryNav.map((item) => (
              <li key={item.label} className="border-b border-white/10 py-4">
                <Link to={item.href} className="block font-display text-[30px] leading-tight text-white">
                  {item.label}
                </Link>
                {item.children ? (
                  <ul className="mt-3 space-y-2">
                    {item.children.map((child) => (
                      <li key={child.href}>
                        <Link to={child.href} className="text-[12px] text-white/55 hover:text-accent">
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3">
            <Link to="/membership" className="btn-accent w-full">
              Join the Forum
            </Link>
            <a href={`mailto:${site.email}`} className="text-center text-[12px] text-white/60 hover:text-white">
              {site.email}
            </a>
          </div>
        </nav>
      </div>
    </>
  );
}