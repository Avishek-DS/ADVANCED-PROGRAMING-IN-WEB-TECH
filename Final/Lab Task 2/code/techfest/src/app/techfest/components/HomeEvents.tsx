"use client";
import Link from "next/link";
import { useEvents } from "../booking-store";
import { categories } from "../data";
import EventCard from "./EventCard";

export default function HomeEvents() {
  const events = useEvents();
  const stats = [
    { label: "Events", value: events.length },
    { label: "Categories", value: categories.length - 1 },
    { label: "Available seats", value: events.reduce((total, event) => total + event.seats - event.booked, 0) },
  ];

  return (
    <>
      <dl className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-3">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col rounded-xl border border-slate-200 bg-white px-5 py-3.5">
            <dt className="order-2 mt-1 text-sm font-medium text-slate-600">{stat.label}</dt>
            <dd className="text-2xl font-bold tracking-tight text-blue-800">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <section className="mt-8" aria-labelledby="featured-events">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <h2 id="featured-events" className="text-xl font-bold tracking-tight sm:text-2xl">Featured events</h2>
          <Link href="/techfest/events" className="text-sm font-semibold text-blue-700 hover:underline">
            Browse all events
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {events.slice(0, 3).map((event) => <EventCard key={event.id} event={event} />)}
        </div>
      </section>
    </>
  );
}
