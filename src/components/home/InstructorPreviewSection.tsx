import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { demoPriceLabel, getDemoInstructors } from "@/lib/demo-instructors";
import { isDemoDataEnabled } from "@/lib/env";
import { toPersianDigits } from "@/lib/money/format";

export function InstructorPreviewSection() {
  const showDemo = isDemoDataEnabled();
  const instructors = showDemo ? getDemoInstructors() : [];

  return (
    <section className="section-pad bg-canvas">
      <Container>
        <SectionHeading
          eyebrow="مربیان"
          title="نزدیک‌ترین مربی مناسب تو"
          description={
            showDemo
              ? "نمایش نمونه در محیط توسعه — پروفایل‌های زیر تأیید نشده و صرفاً برای طراحی رابط هستند."
              : "به‌محض تأیید مربیان، فهرست واقعی اینجا نمایش داده می‌شود."
          }
        />

        {!showDemo ? (
          <EmptyInstructorsState />
        ) : (
          <ul className="mt-12 grid gap-6 lg:grid-cols-3">
            {instructors.map((instructor) => (
              <li key={instructor.id} className="surface-card overflow-hidden rounded-2xl transition hover:border-borderStrong">
                <div className="relative aspect-[5/4] overflow-hidden bg-canvasMuted">
                  <Image
                    src={instructor.imageSrc}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-canvas via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <span className="rounded-full border border-borderSubtle bg-canvasMuted px-2.5 py-0.5 text-[10px] font-semibold text-accentWarm">
                    نمونه · تأییدنشده
                  </span>
                  <h3 className="mt-3 text-lg font-semibold text-ink">{instructor.name}</h3>
                  <p className="text-sm text-inkMuted">{toPersianDigits(instructor.yearsExperience)} سال تجربه</p>
                  <p className="mt-4 text-sm leading-relaxed text-inkSecondary">{instructor.bio}</p>
                  <dl className="mt-5 space-y-2 border-t border-borderSubtle pt-4 text-sm">
                    <div className="flex justify-between gap-4">
                      <dt className="text-inkMuted">قیمت جلسه</dt>
                      <dd className="font-semibold text-accent">{demoPriceLabel(instructor)}</dd>
                    </div>
                    <div>
                      <dt className="text-inkMuted">محدوده</dt>
                      <dd className="mt-1 text-ink">{instructor.areas.join(" · ")}</dd>
                    </div>
                    <div>
                      <dt className="text-inkMuted">مهارت‌ها</dt>
                      <dd className="mt-2 flex flex-wrap gap-1.5">
                        {instructor.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-full bg-canvasMuted px-2.5 py-0.5 text-xs text-inkSecondary"
                          >
                            {skill}
                          </span>
                        ))}
                      </dd>
                    </div>
                  </dl>
                  <Button href={`/instructors?preview=${instructor.id}`} variant="secondary" className="mt-6 w-full">
                    مشاهده پروفایل
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-12 flex justify-center">
          <Button href="/instructors" size="lg">
            جستجوی همه مربیان
          </Button>
        </div>
      </Container>
    </section>
  );
}

function EmptyInstructorsState() {
  return (
    <div className="mt-12 flex flex-col items-center rounded-2xl border border-dashed border-borderStrong bg-canvasMuted/50 px-6 py-14 text-center">
      <div className="relative h-48 w-48 overflow-hidden rounded-2xl">
        <Image
          src="/images/illustrations/illustration-empty-instructors.jpg"
          alt="فعلاً مربی تأییدشده‌ای برای نمایش موجود نیست"
          fill
          className="object-cover"
          sizes="192px"
        />
      </div>
      <p className="mt-8 max-w-md text-sm leading-relaxed text-inkSecondary">
        هنوز مربی تأییدشده‌ای برای نمایش عمومی نداریم. می‌توانی جستجو را آغاز کنی یا درخواست اطلاع‌رسانی ثبت کنی.
      </p>
    </div>
  );
}