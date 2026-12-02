import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Seo } from "@/components/seo/Seo";

export function NotFound() {
  return (
    <>
      <Seo title="Page not found — FDPPUG" description="The page you requested could not be found." path="/404" />
      <section className="relative overflow-hidden bg-navy py-24 text-white sm:py-32">
        <div className="absolute inset-0 grid-lines opacity-50" aria-hidden="true" />
        <div className="container-page relative">
          <p className="text-[12px] text-accent">404</p>
          <h1 className="mt-5 max-w-2xl font-display text-white" style={{ fontSize: "clamp(2.6rem, 6vw, 4.5rem)", lineHeight: 1 }}>
            This page is not part of the record.
          </h1>
          <p className="mt-5 max-w-lg text-[15.5px] leading-relaxed text-white/60">
            The address may have changed, or the page may never have existed. The Forum&apos;s main sections are below.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/" className="btn-accent">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              Back to the homepage
            </Link>
            <Link to="/contact" className="btn-outline-light">
              Contact the Secretariat
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-paper py-14">
        <div className="container-page grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["About the Forum", "/about"],
            ["Membership", "/membership"],
            ["Events & training", "/events"],
            ["Knowledge Hub", "/knowledge"],
          ].map(([label, href]) => (
            <Link key={href} to={href} className="border border-line bg-white p-5 font-display text-[20px] text-ink transition hover:border-ink/30 hover:text-brand">
              {label}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}