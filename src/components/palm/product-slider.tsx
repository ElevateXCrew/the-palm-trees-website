"use client";

import * as React from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MessageCircle } from "lucide-react";
import { COLLECTION_CARDS } from "./page-products";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/* Horizontal product slider — used on the home page below the promise ticker. */
export function ProductSlider() {
  const scrollerRef = React.useRef<HTMLDivElement>(null);
  const pausedRef = React.useRef(false);
  const resumeTimer = React.useRef<number | null>(null);

  const pauseAuto = React.useCallback((ms?: number) => {
    pausedRef.current = true;
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    if (ms) {
      resumeTimer.current = window.setTimeout(() => {
        pausedRef.current = false;
      }, ms);
    }
  }, []);

  const scrollBy = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    pauseAuto(5000);
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  /* Auto-scroll: slow, smooth and continuous; pauses while hovered. */
  React.useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    let raf = 0;
    const speed = 0.5; // px per frame — slow steady glide

    const tick = () => {
      if (!pausedRef.current) {
        const max = el.scrollWidth - el.clientWidth;
        if (el.scrollLeft >= max - 1) {
          el.scrollLeft = 0;
        } else {
          el.scrollLeft += speed;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const onEnter = () => {
      pausedRef.current = true;
    };
    const onLeave = () => {
      pausedRef.current = false;
    };
    const onUserScroll = () => pauseAuto(4000);

    el.addEventListener("pointerenter", onEnter);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("wheel", onUserScroll, { passive: true });
    el.addEventListener("touchstart", onUserScroll, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointerenter", onEnter);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("wheel", onUserScroll);
      el.removeEventListener("touchstart", onUserScroll);
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current);
    };
  }, [pauseAuto]);

  return (
    <section
      aria-label="Featured products"
      className="border-b border-forest/10 bg-white"
    >
      <div className="w-full px-6 pb-14 pt-0 md:px-8">
        {/* Scroller + arrows inside */}
        <div className="relative">
          <button
            type="button"
            aria-label="Scroll products left"
            onClick={() => scrollBy(-1)}
            className="absolute -left-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-forest/15 bg-white/90 text-forest shadow-lg backdrop-blur transition-all duration-300 hover:bg-white md:-left-3"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Scroll products right"
            onClick={() => scrollBy(1)}
            className="absolute -right-1 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-forest/15 bg-white/90 text-forest shadow-lg backdrop-blur transition-all duration-300 hover:bg-white md:-right-3"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>

          <div
            ref={scrollerRef}
            className="flex gap-5 overflow-x-auto py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {COLLECTION_CARDS.map((card) => (
              <a
                key={card.slug}
                href={card.go}
                className={cn(
                  "group relative aspect-[3/4] w-[78vw] shrink-0 overflow-hidden rounded-2xl sm:w-[46vw] lg:w-[24rem]",
                  "transition-transform duration-500 hover:-translate-y-1.5"
                )}
              >
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 46vw, 78vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-forest-deep/90 via-forest-deep/20 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-left">
                  <p className="font-serif text-lg font-semibold leading-snug text-white">
                    {card.name}
                  </p>
                  <p className="mt-1.5 text-sm font-semibold tracking-wide text-sand">
                    {card.tag}
                  </p>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      window.open(
                        `${SITE.phoneHref}?text=${encodeURIComponent(
                          `Hello The Palm Trees, I would like to order ${card.name}. My required trunk height, quantity and project location are:`
                        )}`,
                        "_blank",
                        "noopener,noreferrer"
                      );
                    }}
                    className="mt-3.5 flex w-full translate-y-2 cursor-pointer items-center justify-center gap-2 rounded-full bg-white/95 px-4 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-forest opacity-0 transition-all duration-400 hover:bg-white focus-visible:translate-y-0 focus-visible:opacity-100 focus-visible:outline-none group-hover:translate-y-0 group-hover:opacity-100"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    Order Now
                  </button>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
