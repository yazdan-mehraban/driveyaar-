import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "حریم خصوصی",
};

export default function PrivacyPage() {
  return (
    <Container className="max-w-3xl py-16">
      <p className="eyebrow">قانونی</p>
      <h1 className="mt-3 text-2xl font-bold text-ink">حریم خصوصی</h1>
      <p className="mt-4 leading-relaxed text-inkSecondary">
        سیاست حریم خصوصی شامل نحوه ذخیره آدرس مبدأ، مدارک مربی و سوابق رزرو پس از راه‌اندازی پایگاه داده منتشر خواهد شد.
      </p>
    </Container>
  );
}