import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  markClassName?: string;
  wordClassName?: string;
  showWord?: boolean;
  priority?: boolean;
}

export function Logo({
  className,
  markClassName,
  wordClassName,
  showWord = true,
  priority,
}: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-[0_2px_12px_rgba(11,42,29,0.18)] ring-1 ring-forest/10",
          markClassName
        )}
      >
        <Image
          src="/logo.webp"
          alt=""
          width={40}
          height={40}
          priority={priority}
          className="h-[76%] w-[76%] object-contain"
        />
      </span>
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
