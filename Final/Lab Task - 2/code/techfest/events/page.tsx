"use client";

import { useState } from "react";
import { categories, events } from "../data";
import EventCard from "../components/EventCard";

export default function EventsPage() {
  const [selected, setSelected] = useState("All");

  const visibleEvents =
    selected === "All"
      ? events
      : events.filter((event) => event.category === selected);

  return (
    <div>
      <h1 className="text-3xl font-extrabold text-slate-900">All events</h1>
      <p className="mt-1 text-gray-600">
        Filter by category, then book a seat.
      </p>

      {/* Filter buttons */}
      <div className="mt-6 flex flex-wrap gap-2">
        {categories.map((category) => {
          const isActive = category === selected;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelected(category)}
              aria-pressed={isActive}
              className={`rounded-full border px-5 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? "border-blue-600 bg-blue-600 text-white"
                  : "border-blue-600 bg-white text-blue-600 hover:bg-blue-50"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <p className="mt-5 text-sm text-gray-500">
        Showing {visibleEvents.length} of {events.length} events
      </p>

      {/* Grid */}
      <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleEvents.map((event) => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
}
