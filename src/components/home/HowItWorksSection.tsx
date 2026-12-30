import {
  IconCalendar,
  IconConfidence,
  IconGoal,
  IconInstructor,
} from "@/components/illustrations/HowItWorksIcons";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    title: "هدف رانندگی‌ات را انتخاب کن",
    description: "از پارک دوبل تا بزرگراه — مهارت دقیق را مشخص کن تا مربی مناسب پیدا شود.",
    Icon: IconGoal,
  },
  {
    title: "مربی را انتخاب کن",
    description: "پروفایل، تجربه، محدوده خدمت و قیمت جلسه را مقایسه کن.",
    Icon: IconInstructor,
  },
  {
    title: "جلسه ۶۰ دقیقه‌ای رزرو کن",
    description: "پس از تأیید مربی، پرداخت امن از طریق درگاه (پس از پیکربندی) انجام می‌شود.",
    Icon: IconCalendar,
  },
  {
    title: "با اطمینان تمرین کن",
    description: "مربی به مبدأ تو می‌آید؛ پایان جلسه در همان نقطه. سپس می‌توانی جلسه را ارزیابی کنی.",
    Icon: IconConfidence,
  },
];

export function HowItWorksSection() {
  return (
    <section className="section-pad bg-canvasMuted/30" id="how-it-works">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="مسیر مشتری"
          title="چهار گام تا پشت فرمان"
          description="از انتخاب هدف تا تمرین در محل شما — ساده، شفاف و حرفه‌ای."
          titleId="how-it-works-heading"
        />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="surface-card relative rounded-2xl p-6 text-center transition hover:border-borderStrong"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-canvasMuted text-accent">
                <step.Icon className="h-9 w-9" />
              </div>
              <p className="mt-5 inline-flex rounded-full border border-borderSubtle px-3 py-0.5 font-brand text-xs font-semibold text-accentWarm">
                {index + 1}
              </p>
              <h3 className="mt-3 text-base font-semibold text-ink">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-inkSecondary">{step.description}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}