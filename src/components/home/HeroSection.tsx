import Image from "next/image";
import { BookingSearchCard } from "@/components/home/BookingSearchCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/env";

export function HeroSection() {
  return (
    <section className="relative min-h-[min(92vh,880px)] overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/images/hero/hero-main-campaign.jpg"
          alt="مربی حرفه‌ای در کنار هنرجو در خودروی مدرن — جلسه تمرین رانندگی در شهر"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_40%] animate-fade-in motion-reduce:animate-none"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--color-hero-scrim)" }}
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas via-canvas/40 to-transparent"
          aria-hidden
        />
      </div>

      <Container className="relative flex min-h-[min(92vh,880px)] flex-col justify-end pb-12 pt-28 sm:pb-16 sm:pt-32">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-14">
          <div className="max-w-2xl animate-fade-up motion-reduce:animate-none">
            <p className="eyebrow">{siteConfig.taglineFa}</p>
            <p className="mt-3 font-brand text-sm tracking-wide text-inkMuted" dir="ltr">
              {siteConfig.tagline}
            </p>
            <h1 className="mt-5 text-balance text-3xl font-bold leading-[1.15] text-ink sm:text-4xl lg:text-5xl">
              با اعتمادبه‌نفس، دوباره رانندگی کن.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-inkSecondary sm:text-lg">
              مربی حرفه‌ای رانندگی رو درب منزلت رزرو کن و مهارت‌هایی رو که همیشه برات چالش بودن، با خیال راحت تمرین کن.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/instructors" size="lg">
                رزرو مربی
              </Button>
              <Button href="/skills" variant="outline" size="lg">
                مشاهده خدمات
              </Button>
            </div>
          </div>

          <HeroBookingCard />
        </div>
      </Container>
    </section>
  );
}

function HeroBookingCard() {
  return (
    <div className="animate-fade-up motion-reduce:animate-none [animation-delay:120ms] lg:justify-self-end lg:max-w-md lg:[animation-delay:200ms]">
      <BookingSearchCard id="booking-search" variant="hero" />
    </div>
  );
}