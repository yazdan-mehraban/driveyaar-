import { formatTomanFromRial } from "@/lib/money/format";

export type DemoInstructor = {
  id: string;
  name: string;
  imageSrc: string;
  yearsExperience: number;
  sessionPriceRial: number;
  areas: string[];
  skills: string[];
  bio: string;
  isDemo: true;
};

const DEMO_INSTRUCTORS: DemoInstructor[] = [
  {
    id: "demo-1",
    name: "مربی نمونه — آرش",
    imageSrc: "/images/instructors/instructor-portrait-1.jpg",
    yearsExperience: 8,
    sessionPriceRial: 5_000_000,
    areas: ["شمال تهران", "غرب تهران"],
    skills: ["پارک دوبل", "ترافیک شهری"],
    bio: "این پروفایل فقط برای نمایش رابط کاربری در محیط توسعه است.",
    isDemo: true,
  },
  {
    id: "demo-2",
    name: "مربی نمونه — سارا",
    imageSrc: "/images/instructors/instructor-portrait-2.jpg",
    yearsExperience: 5,
    sessionPriceRial: 4_500_000,
    areas: ["مرکز تهران", "شرق تهران"],
    skills: ["اعتمادبه‌نفس", "تمرین مبتدی"],
    bio: "دادهٔ ساختگی — تأیید نشده.",
    isDemo: true,
  },
  {
    id: "demo-3",
    name: "مربی نمونه — مهدی",
    imageSrc: "/images/instructors/instructor-portrait-3.jpg",
    yearsExperience: 12,
    sessionPriceRial: 5_500_000,
    areas: ["جنوب تهران", "ری"],
    skills: ["بزرگراه", "آمادگی آزمون"],
    bio: "نمایشی؛ برای تست جریان رزرو.",
    isDemo: true,
  },
];

export function getDemoInstructors(): DemoInstructor[] {
  return DEMO_INSTRUCTORS;
}

export function demoPriceLabel(instructor: DemoInstructor): string {
  return formatTomanFromRial(instructor.sessionPriceRial);
}