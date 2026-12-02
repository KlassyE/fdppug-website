import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Seo } from "@/components/seo/Seo";
import { Reveal } from "@/components/ui/Reveal";
import { news } from "@/data/news";

export function NewsDetail() {
  const { slug } = useParams();
  const post = news.find((item) => item.slug === slug);

  if (!post) {
    return (
      <section className="container-page py-24 text-center">
        <p className="eyebrow">Notices</p>
        <h1 className="display-sm mt-4">That notice could not be found.</h1>
        <Link to="/news" className="btn-navy mt-8">
          All news
        </Link>
      </section>
    );
  }

  const related = news.filter((item) => item.slug !== post.slug).slice(0, 2);

  return (
    <>
      <Seo title={`${post.title} — FDPPUG`} description={post.excerpt} path={`/news/${post.slug}`} type="article" />
      <PageHero eyebrow={`${post.category} · ${post.dateLabel}`} title={post.title} trail="News" />

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page max-w-3xl">
          <Link to="/news" className="mb-10 inline-flex items-center gap-2 text-[12px] text-muted transition hover:text-ink">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All news & notices
          </Link>

          <Reveal>
            <article className="prose-editorial border-t border-line pt-8 text-[16.5px]">
              {post.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
          </Reveal>

          {post.link ? (
            <div className="mt-10 border-t border-line pt-6">
              <Link to={post.link.href} className="link-underline text-[13px] font-medium">
                {post.link.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          ) : null}

          {related.length > 0 ? (
            <div className="mt-16 border-t border-line pt-8">
              <p className="eyebrow">More notices</p>
              <ul className="mt-5 divide-y divide-line border-y border-line">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link to={`/news/${item.slug}`} className="group flex items-start justify-between gap-6 py-5">
                      <div>
                        <span className="text-[12px] text-accent-deep">{item.category}</span>
                        <h2 className="mt-1.5 font-display text-[22px] leading-snug text-ink transition group-hover:text-brand">{item.title}</h2>
                      </div>
                      <ArrowRight className="mt-2 h-4 w-4 shrink-0 text-ink/30 transition group-hover:translate-x-1 group-hover:text-accent-deep" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}