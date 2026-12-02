import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import type { ForumEvent } from "@/types";
import { formatDateShort } from "@/utils/format";

interface EventCardProps {
  event: ForumEvent;
  featured?: boolean;
}

export function EventCard({ event, featured = false }: EventCardProps) {
  const date = formatDateShort(event.date);

  return (
    <Link
      to={`/events/${event.slug}`}
      className="group flex h-full flex-col border border-line bg-white transition duration-300 hover:border-brand/50 hover:shadow-[0_18px_40px_-30px_rgba(15,96,159,0.45)]"
    >
      <div className="overflow-hidden">
        <img
          src={event.image}
          alt={event.title}
          loading="lazy"
          width="800"
          height="533"
          className="aspect-[3/2] w-full object-cover transition duration-700 ease-editorial group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
          <div>
            <div className="font-display text-[34px] leading-none text-ink">{date.day}</div>
            <div className="mt-1 text-[12px] text-muted">
              {date.month} {date.year}
            </div>
          </div>
          <div className="flex flex-col items-end gap-2">
            <span className="border border-line px-2.5 py-1 text-[11.5px] text-muted">{event.format}</span>
            <span className="text-[11.5px] text-muted">Past event</span>
          </div>
        </div>

        <h2 className={`mt-4 font-display leading-snug text-ink transition group-hover:text-brand ${featured ? "text-[26px]" : "text-[21px]"}`}>
          {event.title}
        </h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{event.summary}</p>

        <div className="mt-auto pt-5">
          <div className="flex items-start gap-2 text-[12px] text-muted">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
            <span>{event.venue}</span>
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
            <span className="text-[12px] text-muted">{event.time}</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-line transition group-hover:border-brand group-hover:bg-brand group-hover:text-white">
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
