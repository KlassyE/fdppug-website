import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, CalendarDays, Clock, MapPin, Users, Mail } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Seo } from "@/components/seo/Seo";
import { EventCard } from "@/components/EventCard";
import { events } from "@/data/events";
import { site } from "@/data/site";
import { formatDateLong, isPastEvent } from "@/utils/format";

export function EventDetail() {
  const { slug } = useParams();
  const event = events.find((item) => item.slug === slug);

  if (!event) {
    return (
      <section className="container-page py-24 text-center">
        <p className="eyebrow">Events</p>
        <h1 className="display-sm mt-4">That event could not be found.</h1>
        <Link to="/events" className="btn-navy mt-8">
          Back to events
        </Link>
      </section>
    );
  }

  const past = isPastEvent(event.date);
  const others = events.filter((item) => item.slug !== event.slug).slice(0, 2);
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    past ? `Materials: ${event.title}` : event.registrationEmailSubject
  )}`;

  return (
    <>
      <Seo
        title={`${event.title} — FDPPUG`}
        description={event.summary}
        path={`/events/${event.slug}`}
        type="article"
      />
      <PageHero
        eyebrow={`${event.format} · 2026 programme`}
        title={event.title}
        intro={event.summary}
        trail="Events"
      />

      <section className="bg-paper py-16 md:py-20">
        <div className="container-page">
          <Link to="/events" className="mb-10 inline-flex items-center gap-2 text-[12px] text-muted transition hover:text-ink">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All events
          </Link>

          <div className="grid gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
            <div>
              <img src={event.image} alt={event.title + " poster"} width="1200" height="800" className="mb-10 aspect-[3/2] w-full object-cover" />
              <div className="border-l-2 border-accent bg-white px-6 py-5">
                <p className="text-[12px] text-accent-deep">
                  {past ? "Event archive" : "Registration open"}
                </p>
                <p className="mt-2 text-[14px] leading-relaxed text-muted">
                  {past
                    ? `This convening took place on ${formatDateLong(event.date)}. To request materials or an invitation to future convenings, contact the Secretariat.`
                    : "Registration is handled by the FDPPUG Secretariat. Register your interest and the Secretariat will confirm attendance details."}
                </p>
              </div>

              <div className="mt-12">
                <p className="eyebrow">About the convening</p>
                <div className="mt-5 space-y-4 text-[15.5px] leading-[1.75] text-muted">
                  {event.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-accent-deep" aria-hidden="true" />
                    <h2 className="font-display text-[22px] text-ink">Who it is for</h2>
                  </div>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-muted">{event.audience}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-accent-deep" aria-hidden="true" />
                    <h2 className="font-display text-[22px] text-ink">Programme</h2>
                  </div>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
                    The full programme is shared with registered participants. Practitioners who wish to speak or
                    contribute should contact the Secretariat.
                  </p>
                </div>
              </div>

              <div className="mt-12 border-t border-line pt-8">
                <p className="eyebrow">Venue</p>
                <p className="mt-3 font-display text-[24px] text-ink">{event.venue}</p>
                <p className="mt-1 text-[14px] text-muted">{event.address}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${event.venue}, ${event.address}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-[12px] text-brand underline decoration-line underline-offset-4 hover:decoration-brand"
                >
                  Open in maps
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="border border-line bg-white p-6 sm:p-7">
                <p className="text-[12px] text-accent-deep">Details</p>
                <dl className="mt-5 space-y-5">
                  <div className="flex gap-3">
                    <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    <div>
                      <dt className="text-[12px] text-muted">Date</dt>
                      <dd className="mt-1 text-[14px] text-ink">{formatDateLong(event.date)}</dd>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    <div>
                      <dt className="text-[12px] text-muted">Time</dt>
                      <dd className="mt-1 text-[14px] text-ink">{event.time}</dd>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    <div>
                      <dt className="text-[12px] text-muted">Venue</dt>
                      <dd className="mt-1 text-[14px] text-ink">{event.venue}</dd>
                    </div>
                  </div>
                </dl>
                <a href={mailto} className="btn-navy mt-7 w-full">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {past ? "Request materials" : "Register interest"}
                </a>
                <p className="mt-3 text-center text-[12px] leading-relaxed text-muted">
                  {past ? "Opens an email to the Secretariat." : "Opens an email to the Secretariat."}
                </p>
              </div>
            </aside>
          </div>

          {others.length > 0 ? (
            <div className="mt-20 border-t border-line pt-12">
              <div className="flex items-end justify-between gap-4">
                <h2 className="display-sm">Other convenings</h2>
                <Link to="/events" className="hidden text-[12px] text-muted hover:text-ink sm:block">
                  View all
                </Link>
              </div>
              <div className="mt-8 grid gap-5 md:grid-cols-2">
                {others.map((other) => (
                  <EventCard key={other.slug} event={other} />
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </>
  );
}