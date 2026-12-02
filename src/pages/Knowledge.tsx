import { useMemo, useState } from "react";
import { ArrowUpRight, ExternalLink, Search, X } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Seo } from "@/components/seo/Seo";
import { resources, resourceCategories } from "@/data/resources";
import { site } from "@/data/site";
import { cn } from "@/utils/cn";
import type { ResourceCategory } from "@/types";

export function Knowledge() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ResourceCategory>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return resources.filter((resource) => {
      const categoryOk = category === "All" || resource.category === category;
      const queryOk =
        !q ||
        [resource.title, resource.description, resource.publisher, resource.category, resource.type]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return categoryOk && queryOk;
    });
  }, [query, category]);

  const publishers = new Set(resources.map((resource) => resource.publisher)).size;

  return (
    <>
      <Seo
        title="Reference Library - FDPPUG"
        description="Ugandan data protection legislation, regulatory guidance, compliance registers, policy and research, curated by FDPPUG."
        path="/knowledge"
      />
      <PageHero
        eyebrow="Reference Library"
        title="Reference material, kept close."
        intro="A working library of primary and authoritative sources for data protection practice in Uganda. Every entry links to the institution that publishes it."
      >
        <div className="mt-10 flex flex-wrap gap-8 border-t border-white/15 pt-6">
          <div>
            <p className="font-display text-[32px] leading-none text-accent">{resources.length}</p>
            <p className="mt-1 text-[12px] text-white/50">Sources listed</p>
          </div>
          <div>
            <p className="font-display text-[32px] leading-none text-accent">{publishers}</p>
            <p className="mt-1 text-[12px] text-white/50">Publishers</p>
          </div>
          <div>
            <p className="font-display text-[32px] leading-none text-accent">{resourceCategories.length - 1}</p>
            <p className="mt-1 text-[12px] text-white/50">Categories</p>
          </div>
        </div>
      </PageHero>

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page">
          <div className="grid gap-10 lg:grid-cols-[1fr_320px] lg:gap-16">
            <div className="order-2 lg:order-1">
              <div className="flex flex-col gap-4 border-b border-line pb-6 sm:flex-row sm:items-center sm:justify-between">
                <label className="relative block w-full sm:max-w-sm">
                  <span className="sr-only">Search resources</span>
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search titles, publishers, topicsâ€¦"
                    className="w-full border border-line bg-white py-3 pl-11 pr-10 text-[14px] text-ink outline-none transition placeholder:text-muted/60 focus:border-ink/40 focus:ring-2 focus:ring-accent/30"
                  />
                  {query ? (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted hover:text-ink"
                      aria-label="Clear search"
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </label>
                <p className="text-[12px] text-muted" aria-live="polite">
                  {filtered.length} {filtered.length === 1 ? "resource" : "resources"}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
                {resourceCategories.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setCategory(option)}
                    aria-pressed={category === option}
                    className={cn(
                      "border px-3.5 py-1.5 text-[12px] transition",
                      category === option
                        ? "border-navy bg-navy text-white"
                        : "border-line bg-white text-muted hover:border-ink/30 hover:text-ink"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>

              {filtered.length > 0 ? (
                <div className="mt-8 divide-y divide-line border-y border-line">
                  {filtered.map((resource, i) => (
                    <Reveal key={resource.id} delay={0.02 * i}>
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group grid gap-4 py-7 sm:grid-cols-[1fr_auto] sm:items-start"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-3 text-[12px]">
                            <span className="text-accent-deep">{resource.category}</span>
                            <span className="h-3 w-px bg-line" aria-hidden="true" />
                            <span className="text-muted">{resource.type}</span>
                            <span className="h-3 w-px bg-line" aria-hidden="true" />
                            <span className="text-muted">{resource.year}</span>
                          </div>
                          <h2 className="mt-3 font-display text-[26px] leading-tight text-ink transition group-hover:text-brand">
                            {resource.title}
                          </h2>
                          <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted">{resource.description}</p>
                          <p className="mt-3 text-[12px] text-muted">{resource.publisher}</p>
                        </div>
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line transition group-hover:border-accent group-hover:bg-accent group-hover:text-navy">
                          <ExternalLink className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </a>
                    </Reveal>
                  ))}
                </div>
              ) : (
                <div className="mt-8 border border-line bg-white p-10 text-center">
                  <p className="font-display text-2xl text-ink">Nothing matches that search.</p>
                  <p className="mx-auto mt-2 max-w-md text-[14px] leading-relaxed text-muted">
                    Try a broader term or another category. If the material you need is not here, ask the Secretariat.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      setCategory("All");
                    }}
                    className="btn-outline mt-6"
                  >
                    Reset filters
                  </button>
                </div>
              )}
            </div>

            <aside className="order-1 space-y-6 lg:order-2">
              <Reveal>
                <div className="border border-line bg-white p-6">
                  <p className="eyebrow">Start here</p>
                  <h2 className="mt-3 font-display text-[24px] leading-tight text-ink">The principal statute</h2>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                    Uganda&apos;s Data Protection and Privacy Act, 2019 establishes the rights of data subjects and the
                    obligations of organisations that process personal data.
                  </p>
                  <a
                    href="https://ulii.org/en/akn/ug/act/2019/9/eng@2019-02-25"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 text-[12px] text-brand underline decoration-line underline-offset-4 hover:decoration-brand"
                  >
                    Read the Act
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </Reveal>

              <Reveal delay={0.05}>
                <div className="border border-line bg-mist p-6">
                  <p className="eyebrow">Contribute</p>
                  <h2 className="mt-3 font-display text-[24px] leading-tight text-ink">The library is growing.</h2>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                    The Secretariat is compiling practice notes, briefings and training material. Practitioners with
                    material they are authorised to share are invited to get in touch.
                  </p>
                  <a
                    href={`mailto:${site.email}?subject=${encodeURIComponent("Reference library contribution")}`}
                    className="btn-outline mt-5 w-full"
                  >
                    Offer a resource
                  </a>
                </div>
              </Reveal>

              <p className="text-[11.5px] leading-relaxed text-muted">
                External links open the publisher&apos;s website in a new tab. FDPPUG does not control external content
                and is not responsible for its availability.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-16">
        <div className="container-page">
          <SectionHeading eyebrow="A note on sources" title="Primary over secondary." className="max-w-2xl" />
          <p className="mt-5 max-w-2xl text-[15px] leading-relaxed text-muted">
            Where possible, the Reference library links to the original statute, the responsible regulator or the
            publishing institution rather than to summaries. This is deliberate: practitioners should reason from the
            source.
          </p>
        </div>
      </section>
    </>
  );
}
