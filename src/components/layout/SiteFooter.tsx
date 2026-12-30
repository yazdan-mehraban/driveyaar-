import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/env";

const footerLinks = [
  {
    title: "خدمات",
    links: [
      { href: "/instructors", label: "جستجوی مربی" },
      { href: "/skills", label: "مهارت‌های رانندگی" },
      { href: "/how-it-works", label: "نحوه کار" },
    ],
  },
  {
    title: "مربیان",
    links: [
      { href: "/become-instructor", label: "ثبت‌نام مربی" },
      { href: "/login", label: "ورود مربی" },
    ],
  },
  {
    title: "قانونی",
    links: [
      { href: "/legal/terms", label: "شرایط استفاده" },
      { href: "/legal/privacy", label: "حریم خصوصی" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-borderSubtle bg-canvasMuted">
      <Container className="grid gap-12 py-16 md:grid-cols-[1.35fr_1fr_1fr_1fr]">
        <div>
          <div lang="en" dir="ltr" className="brand-lockup">
            <BrandLogo variant="full" />
          </div>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-inkSecondary">
            مربی حرفه‌ای رانندگی، در محل شما. تمرین یک‌به‌یک برای اعتماد پشت فرمان — ابتدا در {siteConfig.city}.
          </p>
          <p className="mt-4 font-brand text-sm tracking-wide text-accentWarm" dir="ltr">
            {siteConfig.tagline}
          </p>
          <p className="mt-6 text-xs text-inkMuted">راه‌های ارتباطی پس از راه‌اندازی رسمی منتشر می‌شوند.</p>
        </div>
        {footerLinks.map((group) => (
          <div key={group.title}>
            <h3 className="text-sm font-semibold text-ink">{group.title}</h3>
            <ul className="mt-4 space-y-2.5">
              {group.links.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-inkSecondary transition hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <FooterLegalBar />
    </footer>
  );
}

function FooterLegalBar() {
  return (
    <div className="border-t border-borderSubtle">
      <Container className="flex flex-col gap-3 py-6 text-xs text-inkMuted sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} DriveYaar. تمامی حقوق محفوظ است.</p>
        <p className="max-w-xl leading-relaxed">
          رانندگی در معابر عمومی منوط به مجوزهای قانونی و صلاحیت مربی است. درایویار جایگزین مراجع رسمی صدور گواهینامه نیست.
        </p>
      </Container>
    </div>
  );
}