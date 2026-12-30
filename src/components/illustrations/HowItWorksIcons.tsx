export function IconGoal({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="8" className="fill-accent" />
      <path d="M24 4v8M24 36v8M4 24h8M36 24h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconInstructor({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="16" r="8" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 42c0-8.837 7.163-16 16-16s16 7.163 16 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="30" y="26" width="12" height="10" rx="2" className="fill-accent" stroke="currentColor" strokeWidth="1.25" />
    </svg>
  );
}

export function IconCalendar({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <rect x="6" y="10" width="36" height="32" rx="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 18h36" stroke="currentColor" strokeWidth="1.5" />
      <path d="M16 6v8M32 6v8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="14" y="24" width="8" height="8" rx="1" className="fill-accent" />
    </svg>
  );
}

export function IconConfidence({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden>
      <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.5" opacity="0.35" />
      <path
        d="M10 26l8 8 20-22"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}