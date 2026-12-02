import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Seo } from "@/components/seo/Seo";
import { news, newsCategories } from "@/data/news";
import { cn } from "@/utils/cn";

type Category = (typeof newsCategories)[number];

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
        title="News Updates - FDPPUG"
        description="News updates from the Forum for Data Protection Practitioners Uganda: dialogues, regulator engagement, advocacy and events."
        path="/news"
      />
      <PageHero
        eyebrow="News Updates"
        title="The work, in its own record."
        intro="Dialogues, regulator engagement, advocacy and the work of FDPPUG members across Uganda."
        trail="News Updates"
        image="/assets/gallery/makerere-panel.webp"
        imageAlt="Panellists at the inaugural Makerere University Data Protection Dialogue."
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-page">
          <div className="flex flex-col gap-5 border-b border-line pb-7 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter news by category">
              {newsCategories.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCategory(option)}
                  aria-pressed={category === option}
                  className={cn(
                    "border px-3.5 py-1.5 text-[12.5px] transition",
                    category === option
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-white text-muted hover:border-brand/50 hover:text-ink"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
            <label className="relative block w-full lg:max-w-xs">
              <span className="sr-only">Search news</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search news"
                className="w-full border border-line bg-white py-2.5 pl-10 pr-3 text-[13.5px] text-ink outline-none transition placeholder:text-muted/60 focus:border-brand focus:ring-2 focus:ring-accent"
              />
            </label>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((post, i) => (
                <Reveal key={post.slug} delay={0.04 * i} className="h-full">
                  <article className="group flex h-full flex-col">
                    <Link to={`/news/${post.slug}`} className="block overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.imageAlt}
                        width="800"
                        height="533"
                        loading="lazy"
                        className="aspect-[3/2] w-full object-cover transition duration-700 ease-editorial group-hover:scale-[1.03]"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col border-b border-line pb-6 pt-5">
                      <p className="text-[12px] text-muted">
                        {post.dateLabel} <span className="mx-2 text-line">|</span> {post.category}
                      </p>
                      <h2 className="mt-3 font-display text-[22px] leading-snug text-ink transition group-hover:text-brand sm:text-[23px]">
                        <Link to={`/news/${post.slug}`}>{post.title}</Link>
                      </h2>
                      <p className="mt-3 text-[14px] leading-relaxed text-muted">{post.excerpt}</p>
                      <Link to={`/news/${post.slug}`} className="mt-auto inline-flex items-center gap-2 pt-5 text-[12.5px] font-medium text-brand hover:text-navy-700">
                        Read the update
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-line bg-mist p-10 text-center">
              <p className="font-display text-[24px] text-ink">No updates match that search.</p>
              <button
                type="button"
                onClick={() => {
                  setCategory("All");
                  setQuery("");
                }}
                className="btn-outline mt-6"
              >
                Show all updates
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
