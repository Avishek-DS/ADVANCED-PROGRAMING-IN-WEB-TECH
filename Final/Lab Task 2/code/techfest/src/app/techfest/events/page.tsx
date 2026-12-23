"use client";

import { useState } from "react";
import { useEvents } from "../booking-store";
import EventCard from "../components/EventCard";
import { categories } from "../data";

export default function EventsPage() {
  const events = useEvents();
  const [category, setCategory] = useState("All");
  const visibleEvents = category === "All"
    ? events
    : events.filter((event) => event.category === category);

  return (
    <section aria-labelledby="events-title">
      <h1 id="events-title" className="text-3xl font-bold tracking-tight sm:text-4xl">Explore events</h1>
      <p className="mt-2 text-slate-600">Choose a category to find events at AIUB Tech Fest.</p>

      <div role="group" aria-label="Event category" className="mb-6 mt-5 flex flex-wrap gap-2">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`event-filter ${category === item ? "filter-active" : "filter-idle"}`}
          >
            {item}
          </button>
        ))}
      </div>

      <div aria-label="Events" className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleEvents.map((event) => <EventCard key={event.id} event={event} />)}
      </div>
    </section>
  );
}
