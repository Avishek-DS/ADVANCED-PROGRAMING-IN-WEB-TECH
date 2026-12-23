export default function SeatsBar({ booked, seats }: { booked: number; seats: number }) {
  const seatsLeft = Math.max(seats - booked, 0);
  const isFull = seatsLeft === 0;
  const percentage = Math.min((booked / seats) * 100, 100);
  const seatLabel = seatsLeft === 1 ? "seat" : "seats";

  return (
    <div>
      <div className="mb-2 flex flex-wrap justify-between gap-1 text-xs font-medium text-slate-600">
        <span>{booked} / {seats} booked</span>
        <span className={isFull ? "font-semibold text-red-700" : "text-slate-600"}>
          {isFull ? "Event full" : `${seatsLeft} ${seatLabel} left`}
        </span>
      </div>
      <div
        role="progressbar"
        aria-label="Seats booked"
        aria-valuenow={booked}
        aria-valuemin={0}
        aria-valuemax={seats}
        className="h-2.5 overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className={isFull ? "h-full rounded-full bg-red-600" : "h-full rounded-full bg-blue-600"}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
