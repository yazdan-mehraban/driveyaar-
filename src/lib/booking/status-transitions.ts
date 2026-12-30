import type { BookingStatus } from "@/lib/booking/statuses";

type Role = "CUSTOMER" | "INSTRUCTOR" | "ADMIN" | "SYSTEM";

const transitions: Record<
  BookingStatus,
  Partial<Record<BookingStatus, Role[]>>
> = {
  PENDING: {
    ACCEPTED: ["INSTRUCTOR", "ADMIN"],
    REJECTED: ["INSTRUCTOR", "ADMIN"],
    CANCELLED: ["CUSTOMER", "ADMIN"],
  },
  ACCEPTED: {
    PAYMENT_PENDING: ["SYSTEM", "ADMIN"],
    CANCELLED: ["CUSTOMER", "INSTRUCTOR", "ADMIN"],
  },
  PAYMENT_PENDING: {
    CONFIRMED: ["SYSTEM", "ADMIN"],
    CANCELLED: ["CUSTOMER", "ADMIN"],
  },
  CONFIRMED: {
    IN_PROGRESS: ["INSTRUCTOR", "ADMIN"],
    CANCELLED: ["CUSTOMER", "INSTRUCTOR", "ADMIN"],
  },
  IN_PROGRESS: {
    COMPLETED: ["INSTRUCTOR", "ADMIN"],
  },
  COMPLETED: {},
  REJECTED: {},
  CANCELLED: {
    REFUNDED: ["ADMIN", "SYSTEM"],
  },
  REFUNDED: {},
};

export function canTransitionBooking(
  from: BookingStatus,
  to: BookingStatus,
  role: Role,
): boolean {
  const allowed = transitions[from]?.[to];
  if (!allowed) return false;
  return allowed.includes(role);
}

export function assertBookingTransition(
  from: BookingStatus,
  to: BookingStatus,
  role: Role,
): void {
  if (!canTransitionBooking(from, to, role)) {
    throw new Error(`انتقال وضعیت از ${from} به ${to} برای نقش ${role} مجاز نیست.`);
  }
}