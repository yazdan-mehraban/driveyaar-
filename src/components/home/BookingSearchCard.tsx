"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { DRIVING_SKILL_CATEGORIES } from "@/lib/driving-skills";
import { TEHRAN_SERVICE_AREAS } from "@/lib/tehran-areas";

type Variant = "hero" | "inline";

export function BookingSearchCard({ id, variant = "inline" }: { id?: string; variant?: Variant }) {
  const router = useRouter();
  const [skill, setSkill] = useState<string>(DRIVING_SKILL_CATEGORIES[0]?.slug ?? "");
  const [area, setArea] = useState<string>(TEHRAN_SERVICE_AREAS[0]?.slug ?? "");
  const [date, setDate] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    const params = new URLSearchParams();
    if (skill) params.set("skill", skill);
    if (area) params.set("area", area);
    if (date) params.set("date", date);
    router.push(`/instructors?${params.toString()}`);
  }

  const shell =
    variant === "hero"
      ? "surface-card rounded-2xl p-5 sm:p-6 backdrop-blur-md bg-elevated/90"
      : "surface-card rounded-2xl p-5 sm:p-6";

  return (
    <form id={id} onSubmit={onSubmit} className={shell} aria-label="جستجوی مربی رانندگی">
      <p className="mb-4 text-sm font-semibold text-ink">جستجوی سریع مربی</p>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1.5 text-right text-xs font-medium text-inkMuted">
          مهارت موردنظر
          <select className="field" value={skill} onChange={(e) => setSkill(e.target.value)}>
            {DRIVING_SKILL_CATEGORIES.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.titleFa}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-right text-xs font-medium text-inkMuted">
          محدوده مبدأ (تهران)
          <select className="field" value={area} onChange={(e) => setArea(e.target.value)}>
            {TEHRAN_SERVICE_AREAS.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-right text-xs font-medium text-inkMuted sm:col-span-2">
          تاریخ ترجیحی
          <input
            type="date"
            className="field"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().slice(0, 10)}
          />
        </label>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="w-full rounded-full bg-accent px-4 py-3.5 text-sm font-semibold text-canvas transition hover:bg-accentHover active:scale-[0.99] motion-reduce:active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent/50 focus-visible:ring-offset-canvas"
          >
            جستجوی مربیان
          </button>
        </div>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-inkMuted">
        آدرس دقیق مبدأ پس از انتخاب مربی ثبت می‌شود. جلسات ۶۰ دقیقه‌ای است و پایان جلسه در همان نقطهٔ شروع انجام می‌شود.
      </p>
    </form>
  );
}