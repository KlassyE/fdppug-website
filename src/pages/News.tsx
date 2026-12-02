import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Seo } from "@/components/seo/Seo";
import { news } from "@/data/news";
import { cn } from "@/utils/cn";

const categories = ["All", "Membership", "Events", "Knowledge", "Institutional"] as const;
type Category = (typeof categories)[number];

export function News() {
  const [category, setCategory] = useState<Category>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return news.filter((post) => {
      const categoryOk = category === "All" || post.category === category;
      const queryOk = !q || `${post.title} ${post.excerpt} ${post.category}`.toLowerCase().includes(q);
      return categoryOk && queryOk;
    });
  }, [category, query]);

  return (
    <>
      <Seo
        title="News and notices — FDPPUG"
        description="Announcements, membership notices and updates from the Forum for Data Protection Practitioners Uganda."
        path="/news"
      />
      <PageHero
        eyebrow="News & notices"
        title="Announcements from the Forum."
        intro="Membership notices, programme announcements and updates from the Secretariat."
      />

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page">
          <div className="flex flex-col gap-6 border-b border-line pb-7 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter news by category">
              {categories.map((option) => (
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
            <label className="relative block w-full sm:max-w-xs">
              <span className="sr-only">Search news</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search notices…"
                className="w-full border border-line bg-white py-2.5 pl-10 pr-3 text-[13.5px] text-ink outline-none transition placeholder:text-muted/60 focus:border-ink/40 focus:ring-2 focus:ring-accent/30"
              />
            </label>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-2">
              {filtered.map((post, i) => (
                <Reveal key={post.slug} delay={0.03 * i}>
                  <Link to={`/news/${post.slug}`} className="group grid gap-4 border-b border-line py-8 transition sm:grid-cols-[180px_1fr_auto] sm:items-start sm:gap-8">
                    <div className="flex flex-wrap items-center gap-3 text-[12px] sm:flex-col sm:items-start sm:gap-1.5">
                      <span className="text-accent-deep">{post.category}</span>
                      <span className="text-muted">{post.dateLabel}</span>
                    </div>
                    <div>
                      <h2 className="font-display text-[26px] leading-snug text-ink transition group-hover:text-brand sm:text-[29px]">
                        {post.title}
                      </h2>
                      <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-muted">{post.excerpt}</p>
                    </div>
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition group-hover:border-accent group-hover:bg-accent group-hover:text-navy">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-8 border border-line bg-white p-10 text-center">
              <p className="font-display text-2xl text-ink">No notices match this filter.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setQuery("");
                }}
                className="btn-outline mt-6"
              >
                Show all notices
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}