"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE, viewportOnce } from "@/lib/motion";

/* ---------------- Scroll reveal wrapper ---------------- */

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "section" | "article" | "li" | "span";
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 30,
  as = "div",
}: RevealProps) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewportOnce}
      transition={{ duration: 0.75, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

/* ---------------- Image reveal — masked zoom-out ---------------- */

interface RevealImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  delay?: number;
}

export function RevealImage({
  src,
  alt,
  className,
  imgClassName,
  sizes = "(max-width: 1024px) 100vw, 50vw",
  priority = false,
  delay = 0,
}: RevealImageProps) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={cn("relative overflow-hidden", className)}
      initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "inset(6% 6% 6% 6% round 24px)" }}
      whileInView={
        reduce
          ? { opacity: 1 }
          : { opacity: 1, clipPath: "inset(0% 0% 0% 0% round 24px)" }
      }
      viewport={viewportOnce}
      transition={{ duration: 1.05, ease: EASE, delay }}
    >
      <motion.div
        className="absolute inset-0"
        initial={reduce ? undefined : { scale: 1.16 }}
        whileInView={reduce ? undefined : { scale: 1 }}
        viewport={viewportOnce}
        transition={{ duration: 1.35, ease: EASE, delay }}
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className={cn("object-cover", imgClassName)}
        />
      </motion.div>
    </motion.div>
  );
}

/* ---------------- Section heading ---------------- */

interface SectionHeadingProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
  titleClassName?: string;
  descriptionClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  dark = false,
  className,
  titleClassName,
  descriptionClassName,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col",
        align === "center" ? "items-center text-center" : "items-start",
        className
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em]",
          dark ? "text-sand" : "text-moss"
        )}
      >
        <span
          className={cn(
            "h-px w-9",
            dark ? "bg-sand/70" : "bg-date-gold"
          )}
          aria-hidden="true"
        />
        {eyebrow}
        {align === "center" && (
          <span
            className={cn("h-px w-9", dark ? "bg-sand/70" : "bg-date-gold")}
            aria-hidden="true"
          />
        )}
      </span>
      <h2
        className={cn(
          "mt-5 font-serif text-4xl font-semibold leading-[1.08] text-balance sm:text-5xl",
          dark ? "text-cream" : "text-forest",
          titleClassName
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 max-w-2xl text-[1.05rem] leading-relaxed",
            dark ? "text-cream/70" : "text-muted-foreground",
            align === "center" ? "mx-auto" : "text-left",
            descriptionClassName
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
