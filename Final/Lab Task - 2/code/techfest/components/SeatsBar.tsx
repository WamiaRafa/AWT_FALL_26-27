export default function SeatsBar({
  booked,
  seats,
}: {
  booked: number;
  seats: number;
}) {
  const percent = Math.min(100, Math.round((booked / seats) * 100));
  const isFull = booked >= seats;
  const isAlmostFull = !isFull && percent >= 80;

  const fillColor = isFull
    ? "bg-red-500"
    : isAlmostFull
      ? "bg-amber-500"
      : "bg-blue-500";

  const labelColor = isFull ? "text-red-600" : "text-gray-600";

  return (
    <div>
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-gray-200">
        {/* The only inline style in the project: width comes from data */}
        <div
          className={`h-full rounded-full ${fillColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className={`mt-1.5 text-xs font-medium ${labelColor}`}>
        {isFull ? "Full" : `${seats - booked} ${seats - booked === 1 ? "seat" : "seats"} left`} · {booked}/{seats}
      </p>
    </div>
  );
}
