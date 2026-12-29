"use client";

import { useRouter } from "next/navigation";
import CategoryBadge from "./CategoryBadge";
import SeatsBar from "./SeatsBar";

type Event = {
  id: number;
  title: string;
  category: string;
  date: string;
  venue: string;
  seats: number;
  booked: number;
};

export default function EventCard({ event }: { event: Event }) {
  const router = useRouter();
  const isFull = event.booked >= event.seats;

  return (
    <article className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow transition-shadow duration-200 hover:shadow-xl">
      <div className="mb-3 flex items-center justify-between">
        <CategoryBadge category={event.category} />
        <span className="text-sm font-semibold text-slate-500">
          {event.date}
        </span>
      </div>

      <h3 className="text-lg font-bold text-slate-900">{event.title}</h3>
      <p className="mt-1 text-sm text-gray-500">📍 {event.venue}</p>

      <div className="mt-auto pt-4">
        <SeatsBar booked={event.booked} seats={event.seats} />
      </div>

      <button
        type="button"
        disabled={isFull}
        onClick={() => router.push(`/techfest/register?event=${event.id}`)}
        className="mt-5 w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-300 disabled:text-gray-500"
      >
        {isFull ? "Sold out" : "Book now"}
      </button>
    </article>
  );
}
