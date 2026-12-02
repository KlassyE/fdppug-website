import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock, MapPin, Users, Mail } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Seo } from "@/components/seo/Seo";
import { EventCard } from "@/components/EventCard";
import { events } from "@/data/events";
import { gallery } from "@/data/gallery";
import { site } from "@/data/site";
import { formatEventRange } from "@/utils/format";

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

  const others = events.filter((item) => item.slug !== event.slug).slice(0, 2);
  const photos = (event.gallery ?? [])
    .map((id) => gallery.find((photo) => photo.id === id))
    .filter((photo): photo is NonNullable<typeof photo> => Boolean(photo));
  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(`Materials: ${event.title}`)}`;

  return (
    <>
      <Seo
        title={`${event.title} - FDPPUG`}
        description={event.summary}
        path={`/events/${event.slug}`}
        type="article"
        image={event.image}
      />
      <PageHero
        eyebrow={`${event.format} | 2026 programme`}
        title={event.title}
        intro={event.summary}
        trail="Events"
        image={event.image}
        imageAlt={event.title}
        imagePosition="center top"
      />

      <section className="bg-white py-14 md:py-20">
        <div className="container-page">
          <Link to="/events" className="mb-9 inline-flex items-center gap-2 text-[12.5px] text-muted transition hover:text-brand">
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All events
          </Link>

          <div className="grid gap-12 lg:grid-cols-[1fr_340px] lg:gap-16">
            <div>
              <div className="border-l-2 border-brand bg-mist px-6 py-5">
                <p className="text-[12.5px] text-accent-deep">Event archive</p>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">
                  This convening took place on {formatEventRange(event.date, event.endDate)}. To request materials or
                  discuss a future convening, contact the Secretariat.
                </p>
              </div>

              <div className="mt-10">
                <p className="eyebrow">About the convening</p>
                <div className="mt-5 space-y-4 text-[15.5px] leading-[1.8] text-muted">
                  {event.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {photos.length > 0 ? (
                <div className="mt-10">
                  <div className="flex items-center justify-between gap-4">
                    <p className="eyebrow">Photographs</p>
                    <Link to="/gallery" className="text-[12.5px] font-medium text-brand hover:text-navy-700">
                      Full gallery
                    </Link>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {photos.map((photo) => (
                      <Link key={photo.id} to="/gallery" className="group overflow-hidden">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          width="800"
                          height="533"
                          loading="lazy"
                          className="aspect-[3/2] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                        />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4 text-brand" aria-hidden="true" />
                    <h2 className="font-display text-[21px] text-ink">Who it was for</h2>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">{event.audience}</p>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 text-brand" aria-hidden="true" />
                    <h2 className="font-display text-[21px] text-ink">Venue</h2>
                  </div>
                  <p className="mt-3 text-[14px] leading-relaxed text-muted">
                    {event.venue}
                    {event.address ? `, ${event.address}` : ""}
                  </p>
                </div>
              </div>
            </div>

            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="border border-line bg-mist p-6 sm:p-7">
                <p className="text-[12.5px] font-medium text-accent-deep">Details</p>
                <dl className="mt-5 space-y-5">
                  <div className="flex gap-3">
                    <CalendarDays className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    <div>
                      <dt className="text-[12px] text-muted">Date</dt>
                      <dd className="mt-1 text-[14px] text-ink">{formatEventRange(event.date, event.endDate)}</dd>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    <div>
                      <dt className="text-[12px] text-muted">Duration</dt>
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
                  Request materials
                </a>
                <p className="mt-3 text-center text-[12px] leading-relaxed text-muted">Opens an email to the Secretariat.</p>
              </div>
            </aside>
          </div>

          {others.length > 0 ? (
            <div className="mt-16 border-t border-line pt-12">
              <div className="flex items-end justify-between gap-4">
                <h2 className="display-sm">Other convenings</h2>
                <Link to="/events" className="hidden text-[12.5px] text-muted hover:text-brand sm:block">
                  View all
                </Link>
              </div>
              <div className="mt-8 grid gap-6 md:grid-cols-2">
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

