"use client";

import { Suspense, useState, type SubmitEvent } from "react";
import { useSearchParams } from "next/navigation";
import { bookSeat, useEvents } from "../booking-store";

type FormErrors = { name?: string; email?: string; event?: string };

const fieldClass = "reg-field";

function RegisterForm() {
  const searchParams = useSearchParams();
  const events = useEvents();
  const eventId = searchParams.get("event");
  const defaultEvent = events.find((event) => String(event.id) === eventId && event.booked < event.seats);
  const [pickedEvent, setPickedEvent] = useState<string>();
  const [errors, setErrors] = useState<FormErrors>({});
  const [saveError, setSaveError] = useState("");
  const [confirmedEventId, setConfirmedEventId] = useState<number | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const confirmedEvent = events.find((event) => event.id === confirmedEventId);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSubmitting) return;

    const values = new FormData(event.currentTarget);
    const name = String(values.get("name") ?? "").trim();
    const email = String(values.get("email") ?? "").trim();
    const selectedEventId = values.get("event");
    const chosenEvent = events.find((item) => String(item.id) === selectedEventId && item.booked < item.seats);
    const nextErrors: FormErrors = {};

    if (!name) nextErrors.name = "Enter your full name.";
    if (!email) {
      nextErrors.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    if (!chosenEvent) nextErrors.event = "Choose an event with available seats.";

    setErrors(nextErrors);
    setSaveError("");
    setConfirmedEventId(null);
    if (Object.keys(nextErrors).length || !chosenEvent) return;

    setIsSubmitting(true);
    try {
      if (await bookSeat(chosenEvent.id)) {
        setConfirmedEventId(chosenEvent.id);
      } else {
        setErrors({ event: "This event is sold out. Choose another event." });
      }
    } catch {
      setSaveError("The booking could not be saved in this browser. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="full-name" className="block text-sm font-semibold text-slate-800">Full name</label>
          <input
            id="full-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Enter your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            className={[fieldClass, errors.name ? "border-red-500" : "border-slate-300"].join(" ")}
          />
          {errors.name && <p id="name-error" className="mt-1.5 text-sm text-red-700">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-slate-800">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            className={[fieldClass, errors.email ? "border-red-500" : "border-slate-300"].join(" ")}
          />
          {errors.email && <p id="email-error" className="mt-1.5 text-sm text-red-700">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="event" className="block text-sm font-semibold text-slate-800">Event</label>
          <select
            id="event"
            name="event"
            required
            value={pickedEvent ?? String(defaultEvent?.id ?? "")}
            onChange={(event) => setPickedEvent(event.target.value)}
            aria-invalid={Boolean(errors.event)}
            aria-describedby={errors.event ? "event-error" : undefined}
            className={[fieldClass, errors.event ? "border-red-500" : "border-slate-300"].join(" ")}
          >
            <option value="">Select an event</option>
            {events.map((item) => (
              <option key={item.id} value={item.id} disabled={item.booked >= item.seats}>
                {item.title}{item.booked >= item.seats ? " (Sold out)" : ""}
              </option>
            ))}
          </select>
          {errors.event && <p id="event-error" className="mt-1.5 text-sm text-red-700">{errors.event}</p>}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="reg-submit"
        >
          {isSubmitting ? "Registering…" : "Register"}
        </button>
      </form>

      {saveError && <p role="alert" className="mt-4 text-sm text-red-700">{saveError}</p>}
      {confirmedEvent && (
        <div role="status" className="mt-5 rounded-lg border border-green-200 bg-green-50 p-4 text-sm text-green-800">
          <p className="font-bold">Registration successful</p>
          <p className="mt-1">You registered for <strong>{confirmedEvent.title}</strong>.</p>
          <p className="mt-1">Seats left: {confirmedEvent.seats - confirmedEvent.booked}</p>
        </div>
      )}
    </>
  );
}

export default function RegisterPage() {
  return (
    <section className="mx-auto max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-8">
      <h1 className="text-3xl font-bold tracking-tight">Register for an event</h1>
      <p className="mt-2 text-sm text-slate-600">Enter your details and choose an available event.</p>
      <Suspense fallback={<p className="mt-6 text-sm text-slate-600">Loading form…</p>}>
        <RegisterForm />
      </Suspense>
    </section>
  );
}
