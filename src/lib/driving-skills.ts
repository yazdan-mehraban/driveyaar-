export type DrivingSkillCategory = {
  slug: string;
  titleFa: string;
  descriptionFa: string;
  imageSrc: string;
  imageAlt: string;
  layout?: "feature" | "standard";
};

export const DRIVING_SKILL_CATEGORIES: DrivingSkillCategory[] = [
  {
    slug: "parallel-parking",
    titleFa: "پارک دوبل",
    descriptionFa: "تمرین پارک موازی و کنترل دقیق فرمان در کنار پیاده‌رو.",
    imageSrc: "/images/services/service-parallel-parking.jpg",
    imageAlt: "مربی در حال راهنمایی هنرجو برای پارک دوبل در شهر",
    layout: "feature",
  },
  {
    slug: "confidence",
    titleFa: "اعتمادبه‌نفس رانندگی",
    descriptionFa: "کاهش استرس و تمرکز بر رانندگی آگاهانه و ایمن.",
    imageSrc: "/images/services/service-confidence.jpg",
    imageAlt: "راننده‌ای با اعتمادبه‌نفس در حال تمرین با مربی",
    layout: "feature",
  },
  {
    slug: "highway-driving",
    titleFa: "رانندگی در بزرگراه",
    descriptionFa: "ادغام ایمن، تغییر خط و مدیریت سرعت با همراهی مربی.",
    imageSrc: "/images/services/service-highway.jpg",
    imageAlt: "جلسه تمرین رانندگی در بزرگراه با حضور مربی",
    layout: "feature",
  },
  {
    slug: "city-traffic",
    titleFa: "ترافیک شهری",
    descriptionFa: "عبور از تقاطع‌ها، سبقت‌های کوتاه و تصمیم‌گیری در شلوغی.",
    imageSrc: "/images/services/service-city-traffic.jpg",
    imageAlt: "تمرین رانندگی در ترافیک شهری",
  },
  {
    slug: "exam-prep",
    titleFa: "آمادگی آزمون عملی",
    descriptionFa: "مرور مسیرها و نکات ارزیابی مطابق مقررات معتبر.",
    imageSrc: "/images/services/service-exam-prep.jpg",
    imageAlt: "آمادگی برای آزمون عملی رانندگی",
  },
  {
    slug: "crowded-parking",
    titleFa: "پارک در مناطق شلوغ",
    descriptionFa: "مانور در پارکینگ و خیابان‌های پرتردد با آرامش.",
    imageSrc: "/images/services/service-crowded-parking.jpg",
    imageAlt: "تمرین پارک در فضای شلوغ شهری",
  },
  {
    slug: "beginner",
    titleFa: "تمرین مبتدی",
    descriptionFa: "شروع کنترل‌شده برای افراد واجد شرایط قانونی آموزش.",
    imageSrc: "/images/services/service-beginner.jpg",
    imageAlt: "اولین جلسات تمرین رانندگی در محیط آرام",
  },
  {
    slug: "custom",
    titleFa: "جلسات اختصاصی",
    descriptionFa: "برنامه‌ای متناسب با اهداف شخصی شما و محدودیت‌های زمانی.",
    imageSrc: "/images/services/service-custom-lesson.jpg",
    imageAlt: "برنامه‌ریزی جلسه اختصاصی با مربی",
  },
];