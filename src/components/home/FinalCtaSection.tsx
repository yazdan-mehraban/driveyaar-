import Image from "next/image";
import { BookingSearchCard } from "@/components/home/BookingSearchCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function FinalCtaSection() {
  return (
    <section className="section-pad bg-canvas">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-borderSubtle">
          <div className="absolute inset-0">
            <Image
              src="/images/brand/brand-booking-success.jpg"
              alt=""
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover"
              aria-hidden
            />
            <div className="absolute inset-0 bg-canvas/88 dark:bg-canvas/90" />
          </div>
          <div className="relative grid gap-10 px-6 py-12 sm:px-12 sm:py-14 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-balance text-2xl font-bold text-ink sm:text-3xl">همین امروز اولین جلسه را رزرو کن</h2>
              <p className="mt-4 text-sm leading-relaxed text-inkSecondary sm:text-base">
                مسیر یادگیری با مربی حرفه‌ای، در محل تو شروع می‌شود. جستجو را پر کن یا مستقیم به فهرست مربیان برو.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href="/instructors" size="lg">
                  رزرو مربی
                </Button>
                <Button href="/register" variant="outline" size="lg">
                  ساخت حساب کاربری
                </Button>
              </div>
            </div>
            <BookingSearchCard />
          </div>
        </div>
      </Container>
    </section>
  );
}