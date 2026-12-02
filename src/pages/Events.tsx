import { useMemo, useState } from "react";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { EventCard } from "@/components/EventCard";
import { Seo } from "@/components/seo/Seo";
import { events, eventFormats } from "@/data/events";
import { site } from "@/data/site";
import { isPastEvent } from "@/utils/format";
import { cn } from "@/utils/cn";

type StatusFilter = "All" | "Upcoming" | "Past";

export function Events() {
  const [status, setStatus] = useState<StatusFilter>("All");
  const [format, setFormat] = useState<(typeof eventFormats)[number]>("All");

  const filtered = useMemo(
    () =>
      events.filter((event) => {
        const past = isPastEvent(event.date);
        const statusOk = status === "All" || (status === "Upcoming" ? !past : past);
        const formatOk = format === "All" || event.format === format;
        return statusOk && formatOk;
      }),
    [status, format]
  );

  const counts = useMemo(
    () => ({
      All: events.length,
      Upcoming: events.filter((e) => !isPastEvent(e.date)).length,
      Past: events.filter((e) => isPastEvent(e.date)).length,
    }),
    []
  );

  return (
    <>
      <Seo
        title="Events and training — FDPPUG"
        description="FDPPUG forums, training workshops and symposia for data protection practitioners in Uganda."
        path="/events"
      />
      <PageHero
        eyebrow="Events & training"
        title="Where the profession meets."
        intro="Forums, workshops and symposia that bring practitioners together around the practical work of data protection."
      />

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page">
          <div className="flex flex-col justify-between gap-8 border-b border-line pb-8 lg:flex-row lg:items-end">
            <Reveal>
              <SectionHeading
                eyebrow="Programme"
                title="The 2026 convenings."
                intro="Each convening has its own page with venue, audience and registration details."
              />
            </Reveal>

            <div className="space-y-4">
              <div role="group" aria-label="Filter events by status" className="flex flex-wrap gap-2">
                {(["All", "Upcoming", "Past"] as StatusFilter[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setStatus(option)}
                    aria-pressed={status === option}
                    className={cn(
                      "border px-4 py-2 text-[12px] transition",
                      status === option
                        ? "border-navy bg-navy text-white"
                        : "border-line bg-white text-muted hover:border-ink/30 hover:text-ink"
                    )}
                  >
                    {option} ({counts[option]})
                  </button>
                ))}
              </div>
              <div role="group" aria-label="Filter events by format" className="flex flex-wrap gap-2">
                {eventFormats.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFormat(option)}
                    aria-pressed={format === option}
                    className={cn(
                      "border px-3 py-1.5 text-[12px] transition",
                      format === option
                        ? "border-accent bg-accent/15 text-ink"
                        : "border-line bg-white text-muted hover:border-ink/30 hover:text-ink"
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filtered.map((event, i) => (
                <Reveal key={event.slug} delay={0.04 * i} className="h-full">
                  <EventCard event={event} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="mt-10 border border-line bg-white p-10 text-center">
              <p className="font-display text-2xl text-ink">
                {status === "Upcoming" ? "No upcoming convenings are currently published." : "No events match this filter."}
              </p>
              <p className="mx-auto mt-3 max-w-xl text-[14px] leading-relaxed text-muted">
                {status === "Upcoming"
                  ? "The Forum announces new convenings through this page and its notices. To register your interest in future events, write to the Secretariat."
                  : "Try a different format or status filter."}
              </p>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Interest: future FDPPUG convenings")}`}
                className="btn-outline mt-6"
              >
                Register interest
              </a>
            </div>
          )}

          <div className="mt-12 grid gap-6 border-t border-line pt-8 sm:grid-cols-3">
            {[
              ["Practitioner-led", "Sessions are led by people who practise, not only by vendors."],
              ["National scope", "Programmes are designed for Uganda's legal, regulatory and enterprise context."],
              ["Practical focus", "The measure of a convening is what participants can do differently afterwards."],
            ].map(([title, text], i) => (
              <Reveal key={title} delay={0.03 * i}>
                <div>
                  <h3 className="mt-2 font-display text-[20px] text-ink">{title}</h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}