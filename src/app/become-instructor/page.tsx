import type { Metadata } from "next";
import { BecomeInstructorSection } from "@/components/home/BecomeInstructorSection";
import { Button } from "@/components/ui/Button";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = {
  title: "مربی شوید",
  description: "به شبکه مربیان DriveYaar بپیوندید — تهران، جلسات ۶۰ دقیقه‌ای، تأیید مدارک.",
  alternates: { canonical: "/become-instructor" },
};

export default function BecomeInstructorPage() {
  return (
    <>
      <PageIntro
        title="به جمع مربیان درایویار بپیوندید"
        description="ثبت‌نام کامل، بارگذاری مدارک و پنل مدیریت در فاز ۲ راه‌اندازی می‌شود. الزامات قانونی و تطابق خودرو بر عهده مربی است و توسط تیم درایویار بررسی می‌شود."
      >
        <Button href="/register?role=instructor" size="lg">
          شروع درخواست
        </Button>
      </PageIntro>
      <BecomeInstructorSection />
    </>
  );
}