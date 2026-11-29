import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  markClassName?: string;
  wordClassName?: string;
  showWord?: boolean;
}

export function Logo({
  className,
  markClassName,
  wordClassName,
  showWord = true,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <svg
        viewBox="0 0 64 64"
        aria-hidden="true"
        className={cn("h-10 w-10 shrink-0", markClassName)}
      >
        <rect width="64" height="64" rx="18" className="fill-forest" />
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          className="text-cream"
        >
          <path d="M32 52c0-9-1-16-2.5-23" />
          <path d="M29.5 29C23 28.5 17.5 24 15 17" />
          <path d="M29.5 29c-3.5-4.5-4.5-10-3.5-16" />
          <path d="M29.5 29c1-6 3.5-10.5 8-13.5" />
          <path d="M29.5 29c6-2 12-1 16.5 3" />
          <path d="M29.5 29c5.5-.5 10.5 1.5 14 6.5" />
        </g>
        <g className="fill-date-gold">
          <circle cx="28" cy="33.5" r="1.7" />
          <circle cx="31.5" cy="34.5" r="1.7" />
          <circle cx="29.5" cy="37.5" r="1.7" />
        </g>
      </svg>
      {showWord && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              "font-serif text-[1.3rem] font-semibold uppercase tracking-[0.14em] xl:text-[1.5rem] xl:tracking-[0.18em]",
              wordClassName
            )}
          >
            The Palm Trees
          </span>
          <span className="mt-1 text-[0.58rem] font-medium uppercase tracking-[0.3em] opacity-70 xl:text-[0.6rem] xl:tracking-[0.32em]">
            Dubai · UAE
          </span>
        </span>
      )}
    </span>
  );
}
