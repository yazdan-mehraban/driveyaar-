import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "شرایط استفاده",
};

export default function TermsPage() {
  return (
    <Container className="max-w-3xl py-16">
      <p className="eyebrow">قانونی</p>
      <h1 className="mt-3 text-2xl font-bold text-ink">شرایط استفاده</h1>
      <p className="mt-4 leading-relaxed text-inkSecondary">
        متن حقوقی نهایی پس از مشاوره حقوقی منتشر می‌شود. DriveYaar واسطه بین مشتری و مربی است؛ مسئولیت تطابق رانندگی با
        قانون بر عهده طرفین و مربی تأییدشده است.
      </p>
    </Container>
  );
}