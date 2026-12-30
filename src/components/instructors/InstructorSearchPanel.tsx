"use client";

import { useMemo } from "react";
import { DRIVING_SKILL_CATEGORIES } from "@/lib/driving-skills";
import { TEHRAN_SERVICE_AREAS } from "@/lib/tehran-areas";

type Props = {
  initialParams: Record<string, string | string[] | undefined>;
};

function readParam(params: Props["initialParams"], key: string): string {
  const value = params[key];
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export function InstructorSearchPanel({ initialParams }: Props) {
  const skill = readParam(initialParams, "skill");
  const area = readParam(initialParams, "area");
  const date = readParam(initialParams, "date");

  const skillLabel = useMemo(
    () => DRIVING_SKILL_CATEGORIES.find((s) => s.slug === skill)?.titleFa,
    [skill],
  );
  const areaLabel = useMemo(
    () => TEHRAN_SERVICE_AREAS.find((a) => a.slug === area)?.label,
    [area],
  );

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8">
      <h2 className="text-lg font-semibold text-ink">فیلترهای جستجو</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-3">
        <FilterChip label="مهارت" value={skillLabel ?? "همه"} />
        <FilterChip label="محدوده" value={areaLabel ?? "تهران"} />
        <FilterChip label="تاریخ" value={date || "نامشخص"} />
      </div>
      <p className="mt-6 text-xs leading-relaxed text-inkMuted">
        فیلترهای قیمت، امتیاز و زمان دقیق پس از راه‌اندازی موجودی مربیان اضافه می‌شوند.
      </p>
    </div>
  );
}

function FilterChip({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-borderSubtle bg-canvasMuted/60 px-4 py-3">
      <p className="text-xs text-inkMuted">{label}</p>
      <p className="mt-1 text-sm font-medium text-ink">{value}</p>
    </div>
  );
}