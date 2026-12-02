import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, CalendarDays, Images, Newspaper } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { Seo } from "@/components/seo/Seo";
import { news } from "@/data/news";
import { events } from "@/data/events";
import { gallery } from "@/data/gallery";

const sections = [
  {
    title: "News Updates",
    href: "/news",
    text: "Dialogues, regulator engagement and the work of the Forum, recorded as it happens.",
    count: `${news.length} updates`,
    icon: Newspaper,
  },
  {
    title: "Events",
    href: "/events",
    text: "The convenings, summits and dialogues FDPPUG has taken part in.",
    count: `${events.length} events`,
    icon: CalendarDays,
  },
  {
    title: "Publications",
    href: "/publications",
    text: "Guidance notes, policy submissions and research for practitioners.",
    count: "Guidance note",
    icon: BookOpen,
  },
  {
    title: "Gallery",
    href: "/gallery",
    text: "Photographs from the Forum's events, visits and convenings.",
    count: `${gallery.length} photographs`,
    icon: Images,
  },
];

export function Resources() {
  return (
    <>
      <Seo
        title="Resources - FDPPUG"
        description="News updates, events, publications and photographs from the Forum for Data Protection Practitioners Uganda."
        path="/resources"
        image="/assets/gallery/bta-trio.webp"
      />
      <PageHero
        eyebrow="Resources"
        title="What we have made, and what we have done."
        intro="News, events, publications and photographs from the Forum's work across Uganda."
        trail="Resources"
        image="/assets/gallery/bta-trio.webp"
        imageAlt="FDPPUG members on stage at the Big Tech Accountability Summit."
        imagePosition="center top"
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-page">
          <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
            {sections.map((section, i) => {
              const Icon = section.icon;
              return (
                <Reveal key={section.href} delay={0.04 * i} className="h-full">
                  <Link to={section.href} className="group flex h-full flex-col justify-between bg-white p-7 transition hover:bg-mist sm:p-9">
                    <div>
                      <Icon className="h-6 w-6 text-brand" aria-hidden="true" />
                      <h2 className="mt-5 font-display text-[26px] leading-tight text-ink transition group-hover:text-brand">
                        {section.title}
                      </h2>
                      <p className="mt-3 max-w-md text-[14px] leading-relaxed text-muted">{section.text}</p>
                    </div>
                    <div className="mt-7 flex items-center justify-between border-t border-line pt-4">
                      <span className="text-[12px] text-muted">{section.count}</span>
                      <ArrowRight className="h-4 w-4 text-ink/30 transition group-hover:translate-x-1 group-hover:text-brand" aria-hidden="true" />
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-10 flex flex-col justify-between gap-5 border border-line bg-mist p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="eyebrow">Reference library</p>
              <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-muted">
                Primary sources for practice: the Data Protection and Privacy Act, the Personal Data Protection
                Office, NITA-U and comparative research.
              </p>
            </div>
            <Link to="/knowledge" className="btn-outline shrink-0">
              Open the library
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
