"use client";

import Link from "next/link";
import { useState } from "react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

const navLinks = [
  { href: "/instructors", label: "جستجوی مربی" },
  { href: "/skills", label: "خدمات" },
  { href: "/how-it-works", label: "نحوه کار" },
  { href: "/become-instructor", label: "مربی شوید" },
];

const navLinkClass =
  "rounded-lg px-1 py-1 text-sm font-medium text-inkSecondary transition hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-borderSubtle bg-canvas/90 backdrop-blur-xl transition-[background,border-color] duration-theme">
      <Container className="flex h-16 items-center justify-between gap-3 sm:gap-4">
        <Link
          href="/"
          lang="en"
          dir="ltr"
          className="brand-lockup flex shrink-0 items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
          aria-label="DriveYaar — صفحه اصلی"
        >
          <BrandLogo variant="full" />
        </Link>

        <nav className="hidden items-center gap-7 xl:gap-9 lg:flex" aria-label="منوی اصلی">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          <Link href="/login" className={`${navLinkClass} px-2`}>
            ورود
          </Link>
          <Button href="/register" variant="ghost" size="md">
            ثبت‌نام
          </Button>
          <Button href="/instructors" size="md">
            رزرو مربی
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Button href="/instructors" size="md" className="!px-4 !py-2 text-xs sm:text-sm">
            رزرو
          </Button>
          <ThemeToggle />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-borderSubtle text-ink transition hover:border-borderStrong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "بستن منو" : "باز کردن منو"}</span>
            <MenuIcon open={open} />
          </button>
        </div>
      </Container>

      {open ? (
        <div id="mobile-nav" className="border-t border-borderSubtle bg-elevated lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-xl px-3 py-3 text-sm font-medium text-ink transition hover:bg-canvasMuted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <MobileNavActions onNavigate={() => setOpen(false)} />
          </Container>
        </div>
      ) : null}
    </header>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className="relative block h-4 w-5">
      <span
        className={`absolute left-0 top-0 block h-0.5 w-5 bg-current transition duration-200 ${open ? "top-[7px] rotate-45" : ""}`}
      />
      <span className={`absolute left-0 top-[7px] block h-0.5 w-5 bg-current transition duration-200 ${open ? "opacity-0" : ""}`} />
      <span
        className={`absolute left-0 top-[14px] block h-0.5 w-5 bg-current transition duration-200 ${open ? "top-[7px] -rotate-45" : ""}`}
      />
    </span>
  );
}

function MobileNavActions({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="mt-3 flex flex-col gap-2 border-t border-borderSubtle pt-4">
      <Button href="/instructors" size="lg" className="w-full" onClick={onNavigate}>
        رزرو مربی
      </Button>
      <div className="grid grid-cols-2 gap-2">
        <Button href="/login" variant="secondary" className="w-full" onClick={onNavigate}>
          ورود
        </Button>
        <Button href="/register" variant="ghost" className="w-full" onClick={onNavigate}>
          ثبت‌نام
        </Button>
      </div>
    </div>
  );
}