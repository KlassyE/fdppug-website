import { Link } from "react-router-dom";
import { ArrowRight, ExternalLink } from "lucide-react";
import { resources } from "@/data/resources";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function KnowledgePreview() {
  const featured = resources.slice(0, 4);
  return (
    <section className="bg-white py-20 md:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Knowledge"
              title="Reference material, kept close."
              intro="A working library of Ugandan legislation, regulatory sources and practitioner guidance — linked to the institutions that publish them."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link to="/knowledge" className="link-underline shrink-0 text-[13px] font-medium">
              Visit the Knowledge Hub
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((resource, i) => (
            <Reveal key={resource.id} delay={0.04 * i} className="h-full">
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between bg-white p-6 transition hover:bg-paper"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[12px] text-accent-deep">{resource.category}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-ink/25 transition group-hover:text-ink" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-[21px] leading-tight text-ink">{resource.title}</h3>
                </div>
                <div className="mt-8 border-t border-line pt-4 text-[11.5px] leading-relaxed text-muted">
                  {resource.publisher}
                  <span className="mt-1 block text-[12px] text-muted">
                    {resource.type}
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <p className="mt-5 text-[12px] text-muted">
          External links open the publisher&apos;s website. The Forum does not control external content.
        </p>
      </div>
    </section>
  );
}