"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "light" | "white" | "gold";
type Size = "sm" | "md" | "lg";

export interface LuxuryButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  icon?: React.ReactNode;
  iconSide?: "left" | "right";
}

const variantClasses: Record<Variant, string> = {
  primary:
    "btn-shine bg-forest text-cream hover:bg-moss hover:shadow-xl hover:shadow-forest/30 hover:-translate-y-0.5",
  outline:
    "btn-shine border border-forest/30 bg-transparent text-forest hover:border-forest hover:bg-forest hover:text-cream hover:shadow-lg hover:shadow-forest/20 hover:-translate-y-0.5",
  light:
    "btn-shine border border-white/45 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-forest hover:shadow-xl hover:shadow-black/20 hover:-translate-y-0.5",
  white:
    "btn-shine bg-white text-forest hover:bg-mist hover:shadow-xl hover:shadow-black/25 hover:-translate-y-0.5",
  gold: "btn-shine bg-date-gold text-forest-deep hover:bg-sand hover:shadow-xl hover:shadow-black/25 hover:-translate-y-0.5",
};

const sizeClasses: Record<Size, string> = {
  sm: "h-9 px-5 text-xs rounded-full",
  md: "h-11 px-7 text-sm rounded-full",
  lg: "h-[3.25rem] px-9 text-[0.95rem] rounded-full",
};

export const LuxuryButton = React.forwardRef<
  HTMLButtonElement,
  LuxuryButtonProps
>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      icon,
      iconSide = "right",
      children,
      type = "button",
      ...props
    },
    ref
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          "group inline-flex cursor-pointer items-center justify-center gap-2.5 font-semibold tracking-wide transition-all duration-300 ease-out",
          "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss active:scale-[0.97]",
          "disabled:pointer-events-none disabled:opacity-55",
          variantClasses[variant],
          sizeClasses[size],
          className
        )}
        {...props}
      >
        {icon && iconSide === "left" && (
          <span className="transition-transform duration-300 group-hover:-translate-x-1">
            {icon}
          </span>
        )}
        <span className="relative z-[2]">{children}</span>
        {icon && iconSide === "right" && (
          <span className="transition-transform duration-300 group-hover:translate-x-1">
            {icon}
          </span>
        )}
      </button>
    );
  }
);
LuxuryButton.displayName = "LuxuryButton";
