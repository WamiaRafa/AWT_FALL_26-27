import Link from "next/link";
import { events } from "./data";
import EventCard from "./components/EventCard";

export default function HomePage() {
  const totalSeats = events.reduce((sum, e) => sum + e.seats, 0);
  const soldOut = events.filter((e) => e.booked >= e.seats).length;

  const stats = [
    { label: "Events", value: events.length },
    { label: "Total seats", value: totalSeats },
    { label: "Sold out", value: soldOut },
  ];

  const featured = events.slice(0, 3);

  return (
    <div className="space-y-10">
      {/* Hero */}
      <section className="rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-700 p-6 text-white shadow-lg sm:p-10">
        <p className="text-sm font-semibold text-sky-200">Jan 10 – 13, 2026</p>
        <h1 className="mt-2 text-4xl font-extrabold leading-tight md:text-5xl">
          AIUB Tech Fest 2026
        </h1>
        <p className="mt-4 max-w-xl text-base text-sky-100 md:text-lg">
          Four days of coding contests, hands-on workshops and student project
          showcases. Pick your events and save a seat.
        </p>
        <Link
          href="/techfest/register"
          className="mt-6 inline-block rounded-lg bg-white px-6 py-3 font-bold text-indigo-700 shadow transition-colors hover:bg-sky-100"
        >
          Register now
        </Link>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm"
          >
            <p className="text-4xl font-extrabold text-blue-600">{stat.value}</p>
            <p className="mt-1 text-sm font-medium text-gray-500">
              {stat.label}
            </p>
          </div>
        ))}
      </section>

      {/* Featured */}
      <section>
        <div className="mb-5 flex items-end justify-between">
          <h2 className="text-2xl font-bold text-slate-900">Featured events</h2>
          <Link
            href="/techfest/events"
            className="text-sm font-semibold text-blue-600 hover:text-blue-800 hover:underline"
          >
            View all events
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
}
