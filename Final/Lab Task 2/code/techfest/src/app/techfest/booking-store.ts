"use client";

import { useSyncExternalStore } from "react";
import { events, type TechFestEvent } from "./data";

const storageKey = "aiub-techfest-booked-seats";
const bookingEvent = "techfest-booking-updated";

type BookedSeats = Record<number, number>;

function subscribe(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) onChange();
  }

  window.addEventListener("storage", onStorage);
  window.addEventListener(bookingEvent, onChange);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(bookingEvent, onChange);
  };
}

function getSnapshot() {
  try {
    return localStorage.getItem(storageKey) ?? "";
  } catch {
    return "";
  }
}

function getServerSnapshot() {
  return "";
}

function readBookedSeats(snapshot: string): BookedSeats {
  if (!snapshot) return {};

  try {
    const parsed: unknown = JSON.parse(snapshot);
    return parsed && typeof parsed === "object" ? (parsed as BookedSeats) : {};
  } catch {
    return {};
  }
}

function getBookedSeats(event: TechFestEvent, savedSeats: BookedSeats) {
  const booked = savedSeats[event.id];
  return Number.isInteger(booked)
    ? Math.min(event.seats, Math.max(event.booked, booked))
    : event.booked;
}

export function useEvents() {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const savedSeats = readBookedSeats(snapshot);
  return events.map((event) => ({ ...event, booked: getBookedSeats(event, savedSeats) }));
}

export async function bookSeat(eventId: number) {
  const event = events.find((item) => item.id === eventId);
  if (!event) return false;

  const saveBooking = () => {
    const savedSeats = readBookedSeats(localStorage.getItem(storageKey) ?? "");
    const booked = getBookedSeats(event, savedSeats);
    if (booked >= event.seats) return false;

    localStorage.setItem(storageKey, JSON.stringify({ ...savedSeats, [event.id]: booked + 1 }));
    window.dispatchEvent(new Event(bookingEvent));
    return true;
  };

  // Recheck availability inside the lock so two tabs cannot book the same last seat.
  return navigator.locks
    ? navigator.locks.request(storageKey, saveBooking)
    : saveBooking();
}
