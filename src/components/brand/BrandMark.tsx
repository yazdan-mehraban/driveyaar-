/**
 * DriveYaar symbol — dual trajectory converging on a forward focal point.
 * Abstract motion + guidance (not literal automotive clipart).
 */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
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
    </svg>
  );
}