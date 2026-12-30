/** Monetary values are stored as integer rials. Commission rate is basis points (bps): 1500 = 15%. */

export type CommissionBreakdown = {
  sessionPriceRial: number;
  commissionRateBps: number;
  platformCommissionRial: number;
  instructorEarningsRial: number;
};

export function calculateCommission(
  sessionPriceRial: number,
  commissionRateBps: number,
): CommissionBreakdown {
  if (!Number.isInteger(sessionPriceRial) || sessionPriceRial < 0) {
    throw new Error("قیمت جلسه باید عدد صحیح غیرمنفی باشد.");
  }
  if (!Number.isInteger(commissionRateBps) || commissionRateBps < 0 || commissionRateBps > 10_000) {
    throw new Error("نرخ کمیسیون نامعتبر است.");
  }

  const platformCommissionRial = Math.floor((sessionPriceRial * commissionRateBps) / 10_000);
  const instructorEarningsRial = sessionPriceRial - platformCommissionRial;

  return {
    sessionPriceRial,
    commissionRateBps,
    platformCommissionRial,
    instructorEarningsRial,
  };
}