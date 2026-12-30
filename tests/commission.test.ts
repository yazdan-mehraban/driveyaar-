import { describe, expect, it } from "vitest";
import { calculateCommission } from "@/lib/money/commission";

describe("calculateCommission", () => {
  it("splits 15% commission for 500_000 rials session", () => {
    const result = calculateCommission(500_000, 1500);
    expect(result.platformCommissionRial).toBe(75_000);
    expect(result.instructorEarningsRial).toBe(425_000);
  });

  it("rejects fractional prices", () => {
    expect(() => calculateCommission(100.5, 1500)).toThrow();
  });
});