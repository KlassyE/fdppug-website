import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import type { ForumEvent } from "@/types";
import { formatDateShort, isPastEvent } from "@/utils/format";
import { cn } from "@/utils/cn";

interface EventCardProps {
  event: ForumEvent;
  featured?: boolean;
}

export function EventCard({ event, featured = false }: EventCardProps) {
  const date = formatDateShort(event.date);
  const past = isPastEvent(event.date);

  return (
    <Link
      to={`/events/${event.slug}`}
      className={cn(
        "group flex h-full flex-col justify-between border border-line bg-white p-6 transition duration-300 hover:border-ink/30 hover:shadow-[0_18px_40px_-30px_rgba(0,27,61,0.45)]",
        featured && "sm:p-8"
      )}
    >
      <div>
        <img src={event.image} alt={event.title + " poster"} loading="lazy" width="600" height="400" className="-mx-6 -mt-6 mb-6 aspect-[3/2] max-w-none object-cover" style={{ width: "calc(100% + 3rem)" }} />
        <div className="flex items-start justify-between gap-4 border-b border-line pb-5">
          <div>
            <div className="font-display text-[42px] leading-none text-ink">{date.day}</div>
            <div className="mt-1 text-[12px] text-muted">
              {date.month} {date.year}
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="border border-line px-2.5 py-1 text-[12px] text-muted">
              {event.format}
            </span>
            <span
              className={cn(
                "text-[12px]",
                past ? "text-muted" : "text-accent-deep"
              )}
            >
              {past ? "Past event" : "Upcoming"}
            </span>
          </div>
        </div>

        <h2 className={cn("mt-5 font-display leading-[1.15] text-ink transition group-hover:text-brand", featured ? "text-[28px]" : "text-[24px]")}>
          {event.title}
        </h2>
        <p className="mt-3 text-[13.5px] leading-relaxed text-muted">{event.summary}</p>
      </div>

      <div className="mt-7">
        <div className="flex items-start gap-2 text-[12px] text-muted">
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-deep" aria-hidden="true" />
          <span>{event.venue}</span>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
          <span className="text-[12px] text-muted">{event.time}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line transition group-hover:border-accent group-hover:bg-accent group-hover:text-navy">
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}