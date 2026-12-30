import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function BecomeInstructorSection() {
  return (
    <section className="section-pad overflow-hidden bg-canvasMuted/40">
      <Container className="grid items-center gap-12 lg:grid-cols-2">
        <div className="relative min-h-[320px] overflow-hidden rounded-2xl lg:min-h-[480px]">
          <Image
            src="/images/brand/brand-become-instructor.jpg"
            alt="مربی حرفه‌ای در کنار خودرو — فرصت همکاری با درایویار"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-canvas/80 via-transparent to-transparent" />
        </div>
        <div>
          <p className="eyebrow">برای مربیان حرفه‌ای</p>
          <h2 className="mt-3 text-balance text-2xl font-bold text-ink sm:text-3xl">
            دانش رانندگی‌ات را به درآمد پایدار تبدیل کن
          </h2>
          <p className="mt-5 text-base leading-relaxed text-inkSecondary">
            در DriveYaar، زمان‌بندی، محدوده خدمت و مهارت‌هایی که تدریس می‌کنی را خودت تعیین می‌کنی. مشتریان جدید و رزروها را
            در یک تجربهٔ یکپارچه مدیریت کن — مدارک پیش از فعال‌سازی بررسی می‌شوند.
          </p>
          <ul className="mt-6 space-y-3 text-sm text-ink">
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              تعیین قیمت جلسه و مناطق تحت پوشش در تهران
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              پذیرش یا رد درخواست رزرو
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
              گزارش درآمد پس از کسر کمیسیون شفاف پلتفرم
            </li>
          </ul>
          <Button href="/become-instructor" size="lg" className="mt-9">
            به جمع مربیان درایویار بپیوندید
          </Button>
          <div className="surface-card mt-8 rounded-2xl p-6">
            <h3 className="text-sm font-semibold text-ink">آغاز ثبت‌نام مربی</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-borderSubtle pb-2">
                <dt className="text-inkMuted">مدت پیش‌فرض جلسه</dt>
                <dd className="text-ink">۶۰ دقیقه</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-borderSubtle pb-2">
                <dt className="text-inkMuted">کمیسیون پلتفرم</dt>
                <dd className="text-ink">قابل تنظیم توسط مدیریت</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-inkMuted">تسویه</dt>
                <dd className="text-ink">پس از پیکربندی درگاه</dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>
    </section>
  );
}