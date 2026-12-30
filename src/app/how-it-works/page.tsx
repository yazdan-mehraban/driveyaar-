import type { Metadata } from "next";
import Image from "next/image";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = {
  title: "نحوه کار",
  description: "از انتخاب مهارت تا تمرین ۶۰ دقیقه‌ای با مربی در محل شما در تهران.",
  alternates: { canonical: "/how-it-works" },
};

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro
        title="نحوه کار DriveYaar"
        description="درایویار بازار آنلاین جلسات تمرین رانندگی است — مربی به مبدأ تو می‌آید، یک ساعت تمرین می‌کنی و در همان نقطه پیاده می‌شوی. رانندگی در خیابان فقط برای افراد واجد شرایط قانونی انجام می‌شود."
      />
      <Container className="py-10">
        <div className="relative aspect-[21/9] overflow-hidden rounded-2xl border border-borderSubtle">
          <Image
            src="/images/brand/brand-booking-success.jpg"
            alt="لحظه تأیید رزرو جلسه تمرین رانندگی"
            fill
            className="object-cover"
            sizes="(max-width: 1280px) 100vw, 1200px"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-canvas/70 via-transparent to-transparent" />
        </div>
      </Container>
      <HowItWorksSection />
    </>
  );
}