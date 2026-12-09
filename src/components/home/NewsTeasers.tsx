import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { news } from "@/data/news";

export function NewsTeasers() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="News updates"
              title="What the Forum has been doing."
              intro="Dialogues, regulator engagement and the work of our members, in their own record."
            />
          </Reveal>
          <Link to="/news" className="link-underline shrink-0 text-[13px] font-medium">
            All news updates
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {news.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={0.05 * i} className="h-full">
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
                  <h3 className="mt-3 font-display text-[22px] leading-snug text-ink transition group-hover:text-brand sm:text-[23px]">
                    <Link to={`/news/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">{post.excerpt}</p>
                  <Link
                    to={`/news/${post.slug}`}
                    className="mt-auto inline-flex items-center gap-2 pt-5 text-[12.5px] font-medium text-brand hover:text-navy-700"
                  >
                    Read the update
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
