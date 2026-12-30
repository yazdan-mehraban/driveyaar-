import { describe, expect, it } from "vitest";
import { hasAvailabilityConflict } from "@/lib/booking/availability";

describe("availability conflicts", () => {
  it("detects overlapping sessions", () => {
    const candidate = {
      start: new Date("2026-01-01T10:00:00Z"),
      end: new Date("2026-01-01T11:00:00Z"),
    };
    const existing = [
      {
        start: new Date("2026-01-01T10:30:00Z"),
        end: new Date("2026-01-01T11:30:00Z"),
      },
    ];
    expect(hasAvailabilityConflict(candidate, existing)).toBe(true);
  });

  it("allows adjacent non-overlapping slots", () => {
    const candidate = {
      start: new Date("2026-01-01T11:00:00Z"),
      end: new Date("2026-01-01T12:00:00Z"),
    };
    const existing = [
      {
        start: new Date("2026-01-01T10:00:00Z"),
        end: new Date("2026-01-01T11:00:00Z"),
      },
    ];
    expect(hasAvailabilityConflict(candidate, existing)).toBe(false);
  });
});