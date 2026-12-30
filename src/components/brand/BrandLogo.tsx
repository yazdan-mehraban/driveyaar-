import { BrandMark } from "@/components/brand/BrandMark";

export type BrandLogoVariant = "full" | "compact" | "mark";

function LogoWordmarkSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 132 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="DriveYaar"
    >
      <text
        x="0"
        y="27"
        direction="ltr"
        unicodeBidi="embed"
        fontFamily="var(--font-brand), system-ui, sans-serif"
        fontSize="19"
        letterSpacing="-0.02em"
      >
        <tspan fill="currentColor" fontWeight="600">
          Drive
        </tspan>
        <tspan className="fill-accent" fontWeight="500">
          Yaar
        </tspan>
      </text>
    </svg>
  );
}

function LogoLockupSvg({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 176 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="DriveYaar"
    >
      <g transform="translate(0 0)" aria-hidden>
        <rect
          x="1.25"
          y="1.25"
          width="37.5"
          height="37.5"
          rx="10.5"
          stroke="currentColor"
          strokeWidth="1.25"
          opacity="0.28"
        />
        <path
          d="M9.5 27.5C9.5 18.5 15 11.5 24 11.5"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M9.5 31.5C9.5 24 14 19 23.5 20.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.42"
        />
        <circle cx="24" cy="11.5" r="3.25" className="fill-accent" />
        <circle cx="9.5" cy="27.5" r="1.85" fill="currentColor" opacity="0.55" />
      </g>
      <text
        x="48"
        y="27"
        direction="ltr"
        unicodeBidi="embed"
        fontFamily="var(--font-brand), system-ui, sans-serif"
        fontSize="19"
        letterSpacing="-0.02em"
      >
        <tspan fill="currentColor" fontWeight="600">
          Drive
        </tspan>
        <tspan className="fill-accent" fontWeight="500">
          Yaar
        </tspan>
      </text>
    </svg>
  );
}

export function BrandLogo({
  variant = "full",
  className = "",
}: {
  variant?: BrandLogoVariant;
  className?: string;
}) {
  const lockupClass = `block h-9 w-auto text-ink sm:h-10 ${className}`.trim();

  if (variant === "mark") {
    return <BrandMark className={`h-9 w-9 text-ink sm:h-10 sm:w-10 ${className}`.trim()} />;
  }

  if (variant === "compact") {
    return (
      <span lang="en" dir="ltr" className="brand-lockup inline-flex items-center gap-2">
        <BrandMark className="h-8 w-8 shrink-0 text-ink sm:h-9 sm:w-9" />
        <LogoWordmarkSvg className="h-8 w-[5.25rem] shrink-0 sm:h-9 sm:w-[5.5rem]" />
      </span>
    );
  }

  return (
    <span lang="en" dir="ltr" className="brand-lockup inline-flex items-center text-ink">
      <BrandMark className={`h-9 w-9 shrink-0 min-[380px]:hidden sm:h-10 sm:w-10 ${className}`.trim()} />
      <LogoLockupSvg className={`${lockupClass} hidden min-[380px]:block`} />
    </span>
  );
}