export type TimeRange = { start: Date; end: Date };

export function rangesOverlap(a: TimeRange, b: TimeRange): boolean {
  return a.start < b.end && b.start < a.end;
}

export function hasAvailabilityConflict(
  candidate: TimeRange,
  existing: TimeRange[],
): boolean {
  return existing.some((slot) => rangesOverlap(candidate, slot));
}