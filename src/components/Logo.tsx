import { cn } from "@/lib/utils";

/** Brand mark: two interlocking rings. Kept in sync with public/favicon.svg. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={cn("size-7", className)}>
      <circle cx="12" cy="17" r="8" stroke="currentColor" strokeWidth="2" />
      <circle cx="20" cy="17" r="8" stroke="var(--gold)" strokeWidth="2" />
      <path d="M16 3.5l1.8 2.2L16 8l-1.8-2.3L16 3.5z" fill="var(--gold)" />
    </svg>
  );
}
