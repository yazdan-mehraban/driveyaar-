import Image from "next/image";
import type { Metadata } from "next";
import { InstructorSearchPanel } from "@/components/instructors/InstructorSearchPanel";
import { Container } from "@/components/ui/Container";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = {
  title: "جستجوی مربی",
  description: "مربی رانندگی را بر اساس مهارت، محدوده تهران، تاریخ و قیمت بیابید.",
  alternates: { canonical: "/instructors" },
};

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function InstructorsPage({ searchParams }: PageProps) {
  const params = await searchParams;

  return (
    <>
      <PageIntro
        title="جستجوی مربی"
        description="موتور جستجو و رزرو کامل در فاز ۳ فعال می‌شود. فیلترهای زیر مرز یکپارچه‌سازی با پایگاه داده هستند."
      />
      <div className="pb-16 pt-10">
        <Container>
          <InstructorSearchPanel initialParams={params} />
          <ComingSoonNotice />
        </Container>
      </div>
    </>
  );
}

function ComingSoonNotice() {
  return (
    <div className="mt-12 flex flex-col items-center rounded-2xl border border-borderSubtle bg-elevated px-6 py-12 text-center">
      <div className="relative h-52 w-52 overflow-hidden rounded-2xl">
        <Image
          src="/images/illustrations/illustration-no-sessions.jpg"
          alt="هنوز جلسه‌ای برای نمایش وجود ندارد"
          fill
          className="object-cover"
          sizes="208px"
        />
      </div>
      <p className="mt-8 max-w-lg text-sm leading-relaxed text-inkSecondary">
        پس از اتصال پایگاه داده و تأیید مربیان، کارت‌های واقعی اینجا نمایش داده می‌شوند. تا آن زمان از صفحهٔ اصلی برای
        آشنایی با مهارت‌ها استفاده کنید.
      </p>
    </div>
  );
}