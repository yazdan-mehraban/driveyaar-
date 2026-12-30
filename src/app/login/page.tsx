import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "ورود",
  robots: { index: false },
};

export default function LoginPage() {
  return (
    <Container className="max-w-md py-16">
      <p className="eyebrow">حساب کاربری</p>
      <h1 className="mt-3 text-2xl font-bold text-ink">ورود به DriveYaar</h1>
      <p className="mt-3 text-sm text-inkSecondary">
        احراز هویت با شماره موبایل و رمز عبور در فاز ۲ (NextAuth + پایگاه داده) پیاده‌سازی می‌شود.
      </p>
      <form className="surface-card mt-8 space-y-4 rounded-2xl p-6 opacity-90" aria-label="فرم ورود — به‌زودی">
        <label className="block text-sm text-ink">
          شماره موبایل
          <input className="field mt-1.5" placeholder="۰۹۱۲۱۲۳۴۵۶۷" disabled />
        </label>
        <label className="block text-sm text-ink">
          رمز عبور
          <input type="password" className="field mt-1.5" disabled />
        </label>
        <Button className="w-full" disabled>
          ورود (به‌زودی)
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-inkMuted">
        حساب ندارید؟{" "}
        <Link href="/register" className="link-accent">
          ثبت‌نام
        </Link>
      </p>
    </Container>
  );
}