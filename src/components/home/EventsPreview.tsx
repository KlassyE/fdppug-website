import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { events } from "@/data/events";
import { formatDateShort, isPastEvent } from "@/utils/format";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EventsPreview() {
  return (
    <section className="border-y border-line bg-mist py-20 md:py-24">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal>
            <SectionHeading
              eyebrow="Convenings"
              title="The 2026 programme."
              intro="Three practitioner convenings in Kampala — a forum, a training workshop and a compliance symposium."
            />
          </Reveal>
          <Reveal delay={0.08}>
            <Link to="/events" className="link-underline shrink-0 text-[13px] font-medium">
              All events & training
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {events.map((event, i) => {
            const d = formatDateShort(event.date);
            const past = isPastEvent(event.date);
            return (
              <Reveal key={event.slug} delay={0.05 * i} className="h-full">
                <Link
                  to={`/events/${event.slug}`}
                  className="group flex h-full flex-col justify-between border border-line bg-white p-6 transition duration-300 hover:border-ink/30 hover:shadow-[0_18px_40px_-30px_rgba(0,27,61,0.4)]"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
                      <div>
                        <div className="font-display text-[40px] leading-none text-ink">{d.day}</div>
                        <div className="mt-1 text-[12px] text-muted">
                          {d.month} {d.year}
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className="border border-line px-2.5 py-1 text-[12px] text-muted">
                          {event.format}
                        </span>
                        {past ? (
                          <span className="text-[12px] text-muted">Past event</span>
                        ) : (
                          <span className="text-[12px] text-accent-deep">Upcoming</span>
                        )}
                      </div>
                    </div>
                    <h3 className="mt-5 font-display text-[25px] leading-[1.15] text-ink transition group-hover:text-brand">
                      {event.title}
                    </h3>
                    <p className="mt-4 text-[13.5px] leading-relaxed text-muted">{event.venue}</p>
                  </div>
                  <div className="mt-8 flex items-center justify-between">
                    <span className="text-[12px] text-muted">{event.time}</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition group-hover:border-accent group-hover:bg-accent group-hover:text-navy">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <p className="mt-8 text-[12px] text-muted">
          Registration interest for future convenings is welcome — write to the Secretariat.
        </p>
      </div>
    </section>
  );
}