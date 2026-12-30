import type { Metadata } from "next";
import { SkillsSection } from "@/components/home/SkillsSection";
import { PageIntro } from "@/components/ui/PageIntro";

export const metadata: Metadata = {
  title: "مهارت‌های رانندگی",
  description: "دسته‌بندی مهارت‌های قابل تمرین با مربی در تهران.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <>
      <PageIntro
        title="مهارت‌های رانندگی"
        description="هر مهارت به مربیان مرتبط لینک دارد. انتخاب دقیق هدف، تطابق بهتری با صلاحیت مربی و خودرو ایجاد می‌کند."
      />
      <SkillsSection showSectionIntro={false} />
    </>
  );
}