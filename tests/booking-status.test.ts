import { describe, expect, it } from "vitest";
import { canTransitionBooking } from "@/lib/booking/status-transitions";

describe("booking status transitions", () => {
  it("allows instructor to accept pending booking", () => {
    expect(canTransitionBooking("PENDING", "ACCEPTED", "INSTRUCTOR")).toBe(true);
  });

  it("blocks customer from confirming without payment path", () => {
    expect(canTransitionBooking("PENDING", "CONFIRMED", "CUSTOMER")).toBe(false);
  });

  it("allows system to confirm after payment pending", () => {
    expect(canTransitionBooking("PAYMENT_PENDING", "CONFIRMED", "SYSTEM")).toBe(true);
  });
});