import { useMemo, useState } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { EventCard } from "@/components/EventCard";
import { Seo } from "@/components/seo/Seo";
import { events, eventFormats } from "@/data/events";
import { site } from "@/data/site";
import { cn } from "@/utils/cn";

export function Events() {
  const [format, setFormat] = useState<(typeof eventFormats)[number]>("All");

  const filtered = useMemo(
    () => (format === "All" ? events : events.filter((event) => event.format === format)),
    [format]
  );

  return (
    <>
      <Seo
        title="Events - FDPPUG"
        description="Dialogues, summits, workshops and convenings attended or convened by the Forum for Data Protection Practitioners Uganda."
        path="/events"
      />
      <PageHero
        eyebrow="Events"
        title="Where the profession meets."
        intro="Dialogues, summits and convenings that bring data protection practitioners together around the work of the profession."
        trail="Events"
        image="/assets/gallery/bta-trio.webp"
        imageAlt="FDPPUG members on stage at the Big Tech Accountability Summit."
        imagePosition="center top"
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-6 border-b border-line pb-8 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="2026 programme"
                title="Our convenings and participation."
                intro="A record of the events FDPPUG has convened or taken part in. New events are announced through News Updates."
              />
            </Reveal>
            <div role="group" aria-label="Filter events by type" className="flex flex-wrap gap-2">
              {eventFormats.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setFormat(option)}
                  aria-pressed={format === option}
                  className={cn(
                    "border px-3.5 py-1.5 text-[12.5px] transition",
                    format === option
                      ? "border-brand bg-brand text-white"
                      : "border-line bg-white text-muted hover:border-brand/50 hover:text-ink"
                  )}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((event, i) => (
                <Reveal key={event.slug} delay={0.04 * i} className="h-full">
                  <EventCard event={event} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-line bg-mist p-10 text-center">
              <p className="font-display text-[24px] text-ink">No events of this type are published yet.</p>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent("Events enquiry")}`} className="btn-navy mt-6">
                Ask the Secretariat
              </a>
            </div>
          )}

          <p className="mt-8 max-w-2xl text-[12.5px] leading-relaxed text-muted">
            Attendance at past events is recorded for transparency. To register interest in a future convening, write
            to{" "}
            <a href={`mailto:${site.email}`} className="text-brand underline decoration-line underline-offset-2 hover:decoration-brand">
              {site.email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
