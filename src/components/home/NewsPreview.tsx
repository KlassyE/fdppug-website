import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { news } from "@/data/news";
import { Reveal } from "@/components/ui/Reveal";

export function NewsPreview() {
  return (
    <section className="bg-paper py-20 md:py-24">
      <div className="container-page grid gap-12 lg:grid-cols-[0.42fr_1fr] lg:gap-20">
        <Reveal>
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-accent" aria-hidden="true" />
              <span className="eyebrow">Notices</span>
            </div>
            <h2 className="display-sm mt-5">Latest from the Forum.</h2>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-muted">
              Announcements, membership notices and updates from the Secretariat.
            </p>
            <Link to="/news" className="link-underline mt-8 w-fit text-[13px] font-medium">
              All news & notices
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <div className="border-t border-line">
          {news.slice(0, 3).map((post, i) => (
            <Reveal key={post.slug} delay={0.04 * i}>
              <Link to={`/news/${post.slug}`} className="group flex items-start justify-between gap-6 border-b border-line py-6">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 text-[12px] text-muted">
                    <span className="text-accent-deep">{post.category}</span>
                    <span className="h-3 w-px bg-line" aria-hidden="true" />
                    <span>{post.dateLabel}</span>
                  </div>
                  <h3 className="mt-3 font-display text-[23px] leading-snug text-ink transition group-hover:text-brand">
                    {post.title}
                  </h3>
                </div>
                <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-ink/30 transition group-hover:translate-x-1 group-hover:text-accent-deep" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}