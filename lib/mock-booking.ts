import { Booking, BookingAvailability } from "@/lib/types";

export const bookingDateOptions = [
  "2026-04-06",
  "2026-04-07",
  "2026-04-08",
  "2026-04-09",
  "2026-04-10",
] as const;

export const bookingTimeOptions = [
  "09:00",
  "10:30",
  "12:00",
  "14:00",
  "16:30",
  "19:00",
] as const;

const availabilityMap: Record<string, BookingAvailability> = {
  "booth-pp-a|2026-04-06|10:30": "limited",
  "booth-pp-a|2026-04-06|12:00": "unavailable",
  "booth-pp-a|2026-04-07|16:30": "limited",
  "booth-pp-a|2026-04-07|19:00": "limited",
  "booth-pp-b|2026-04-06|09:00": "limited",
  "booth-pp-b|2026-04-08|12:00": "unavailable",
  "booth-sc-a|2026-04-08|10:30": "limited",
  "booth-sc-a|2026-04-09|14:00": "unavailable",
  "booth-sc-b|2026-04-10|16:30": "limited",
  "booth-sc-b|2026-04-10|19:00": "unavailable",
};

export type BookingSlotOption = {
  id: string;
  time: string;
  availability: BookingAvailability;
  label: string;
};

export function getMockBookingSlots({
  locationId,
  date,
  bookings,
}: {
  locationId: string;
  date: string;
  bookings: Booking[];
}) {
  return bookingTimeOptions.map((time) => {
    const booked = bookings.some(
      (booking) =>
        booking.locationId === locationId &&
        booking.date === date &&
        booking.time === time &&
        booking.status === "upcoming",
    );

    const availability = booked
      ? "unavailable"
      : availabilityMap[`${locationId}|${date}|${time}`] ?? "available";

    const label =
      availability === "available"
        ? "Tersedia"
        : availability === "limited"
          ? "Hampir penuh"
          : "Tidak tersedia";

    return {
      id: `${locationId}-${date}-${time}`,
      time,
      availability,
      label,
    } satisfies BookingSlotOption;
  });
}
