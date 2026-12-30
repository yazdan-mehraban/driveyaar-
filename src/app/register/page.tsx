import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "ثبت‌نام",
  robots: { index: false },
};

type PageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function RegisterPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const role = readParam(params, "role");

  return (
    <Container className="max-w-lg py-16">
      <p className="eyebrow">حساب کاربری</p>
      <h1 className="mt-3 text-2xl font-bold text-ink">ثبت‌نام در DriveYaar</h1>
      <p className="mt-3 text-sm text-inkSecondary">
        {role === "instructor"
          ? "ثبت‌نام مربی شامل مدارک هویت، مجوز تدریس و مشخصات خودرو خواهد بود."
          : "مشتریان وضعیت گواهینامه را در پروفایل ثبت می‌کنند تا صلاحیت جلسات مشخص شود."}
      </p>
      <form className="surface-card mt-8 space-y-4 rounded-2xl p-6">
        <label className="block text-sm text-ink">
          نام و نام خانوادگی
          <input className="field mt-1.5" disabled placeholder="به‌زودی" />
        </label>
        <label className="block text-sm text-ink">
          شماره موبایل
          <input className="field mt-1.5" disabled placeholder="۰۹۱۲..." />
        </label>
        <label className="block text-sm text-ink">
          وضعیت گواهینامه
          <select className="field mt-1.5" disabled defaultValue="">
            <option value="">انتخاب نشده</option>
          </select>
        </label>
        <Button className="w-full" disabled>
          ادامه (فاز ۲)
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-inkMuted">
        قبلاً ثبت‌نام کرده‌اید؟{" "}
        <Link href="/login" className="link-accent">
          ورود
        </Link>
      </p>
    </Container>
  );
}

function readParam(params: Record<string, string | string[] | undefined>, key: string) {
  const v = params[key];
  if (Array.isArray(v)) return v[0];
  return v;
}