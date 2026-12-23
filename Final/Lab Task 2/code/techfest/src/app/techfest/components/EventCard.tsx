import Link from "next/link";
import type { TechFestEvent } from "../data";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

export default function EventCard({ event }: { event: TechFestEvent }) {
  const isFull = event.booked >= event.seats;

  return (
    <article className="event-card">
      <div className="mb-3"><CategoryBadge category={event.category} /></div>
      <h3 className="text-lg font-bold tracking-tight">{event.title}</h3>
      <p className="mt-1 text-sm text-slate-600">{event.date} · {event.venue}</p>

      <div className="mt-auto pt-5">
        <SeatsBar booked={event.booked} seats={event.seats} />
        {isFull ? (
          <button
            type="button"
            disabled
            className="event-btn event-sold-out"
          >
            Sold out
          </button>
        ) : (
          <Link
            href={`/techfest/register?event=${event.id}`}
            aria-label={`Book ${event.title}`}
            className="event-btn event-book"
          >
            Book
          </Link>
        )}
      </div>
    </article>
  );
}
