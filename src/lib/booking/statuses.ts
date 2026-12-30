export const BOOKING_STATUSES = [
  "PENDING",
  "ACCEPTED",
  "PAYMENT_PENDING",
  "CONFIRMED",
  "IN_PROGRESS",
  "COMPLETED",
  "REJECTED",
  "CANCELLED",
  "REFUNDED",
] as const;

export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export const DEFAULT_SESSION_MINUTES = 60;