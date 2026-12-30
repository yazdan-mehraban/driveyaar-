import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const items = [
  {
    title: "مربیان دارای صلاحیت",
    body: "فرایند بارگذاری مدارک و تأیید توسط تیم درایویار قبل از فعال‌سازی پروفایل.",
  },
  {
    title: "قیمت شفاف",
    body: "نرخ هر جلسه در پروفایل مربی نمایش داده می‌شود؛ کمیسیون پلتفرم جداگانه محاسبه می‌شود.",
  },
  {
    title: "آموزش شخصی‌سازی‌شده",
    body: "هر جلسه ۶۰ دقیقه‌ای متناسب با هدف شما — از پارک دوبل تا بزرگراه.",
  },
  {
    title: "مبدأ در محل شما",
    body: "مربی به محدودهٔ انتخاب‌شده در تهران می‌آید و پایان جلسه در همان نقطه است.",
  },
  {
    title: "نظرات واقعی",
    body: "امتیازدهی فقط پس از اتمام جلسهٔ تأییدشده امکان‌پذیر است — بدون آمار ساختگی.",
  },
];

export function TrustSection() {
  return (
    <section className="border-y border-borderSubtle bg-canvasMuted/50 py-14 sm:py-16" aria-labelledby="trust-heading">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-start">
          <SectionHeading
            eyebrow="چرا درایویار"
            title="اعتماد، شفافیت، تمرکز روی شما"
            description="پلتفرمی برای تمرین مهارت — نه فقط آموزشگاه سنتی. آمار یا گواهینامهٔ جعلی نمایش نمی‌دهیم."
            titleId="trust-heading"
          />
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-borderSubtle bg-borderSubtle sm:grid-cols-2">
            {items.map((item, index) => (
              <li
                key={item.title}
                className={`bg-elevated p-6 transition duration-theme sm:p-7 ${index === items.length - 1 ? "sm:col-span-2" : ""}`}
              >
                <span className="font-brand text-xs text-accentWarm">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-inkSecondary">{item.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}