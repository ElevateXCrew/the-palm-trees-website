"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Phone, X } from "lucide-react";
import { GALLERY, GALLERY_CATEGORIES, type GalleryItem } from "@/lib/gallery";
import { EASE, fadeUp, heroStagger } from "@/lib/motion";
import { Reveal, SectionHeading } from "@/components/palm/reveal";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Ratio → aspect-class maps                                          */
/* ------------------------------------------------------------------ */

const GRID_ASPECT: Record<GalleryItem["ratio"], string> = {
  tall: "aspect-[3/4]",
  square: "aspect-square",
  wide: "aspect-[4/3]",
};

const LIGHTBOX_ASPECT: Record<GalleryItem["ratio"], string> = {
  tall: "aspect-[3/4] w-full max-w-2xl",
  square: "aspect-square w-full max-w-[36rem]",
  wide: "aspect-[16/10] w-full max-w-4xl",
};

const CIRCLE_BUTTON =
  "flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-white/10 text-cream transition-all hover:bg-white hover:text-forest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream";

const CTA_PRIMARY =
  "btn-shine group inline-flex h-[3.25rem] items-center gap-2.5 rounded-full bg-forest px-9 text-[0.95rem] font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss hover:shadow-xl hover:shadow-forest/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss";

const CTA_OUTLINE =
  "btn-shine group inline-flex h-[3.25rem] items-center gap-2.5 rounded-full border border-forest/30 bg-transparent px-9 text-[0.95rem] font-semibold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:border-forest hover:bg-forest hover:text-cream hover:shadow-lg hover:shadow-forest/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss";

/* ------------------------------------------------------------------ */
/*  Lightbox — enlarged photograph viewer                              */
/* ------------------------------------------------------------------ */

interface LightboxProps {
  item: GalleryItem;
  position: number;
  total: number;
  onClose: () => void;
  onNavigate: (dir: 1 | -1) => void;
}

function Lightbox({ item, position, total, onClose, onNavigate }: LightboxProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3, ease: EASE }}
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — enlarged photograph`}
    >
      {/* Backdrop — click to close */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-forest-deep/95 backdrop-blur-xl"
      />

      {/* Prev / Next — desktop, absolute sides */}
      <button
        type="button"
        onClick={() => onNavigate(-1)}
        aria-label="Previous photograph"
        className={cn(CIRCLE_BUTTON, "absolute left-4 top-1/2 z-20 hidden -translate-y-1/2 sm:flex")}
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => onNavigate(1)}
        aria-label="Next photograph"
        className={cn(CIRCLE_BUTTON, "absolute right-4 top-1/2 z-20 hidden -translate-y-1/2 sm:flex")}
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Close */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close gallery view"
        className={cn(CIRCLE_BUTTON, "absolute right-4 top-4 z-20")}
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Content */}
      <motion.div
        className="relative z-10 flex w-full flex-col items-center px-6 py-10 sm:px-24"
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
        animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        <div
          className={cn(
            "relative mx-auto max-h-[78vh] overflow-hidden rounded-[1.25rem] shadow-2xl shadow-black/40",
            LIGHTBOX_ASPECT[item.ratio]
          )}
        >
          <Image
            key={item.src}
            src={item.src}
            alt={item.alt}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1280px) 80vw, 896px"
            className="object-cover"
          />
        </div>

        <div className="mt-6 flex flex-col items-center text-center">
          <h2 className="font-serif text-2xl italic text-cream">{item.title}</h2>
          <p className="mt-1.5 max-w-xl text-[0.9rem] leading-relaxed text-cream/65">
            {item.caption}
          </p>
          <p className="mt-4 text-xs font-semibold tracking-[0.2em] text-sand">
            {String(position + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </p>

          {/* Prev / Next — mobile, below caption */}
          <div className="mt-5 flex items-center gap-3 sm:hidden">
            <button
              type="button"
              onClick={() => onNavigate(-1)}
              aria-label="Previous photograph"
              className={CIRCLE_BUTTON}
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate(1)}
              aria-label="Next photograph"
              className={CIRCLE_BUTTON}
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Gallery page                                                       */
/* ------------------------------------------------------------------ */

export function PageGallery() {
  const reduce = useReducedMotion();
  const [activeCategory, setActiveCategory] = React.useState<
    GalleryItem["category"] | "All"
  >("All");
  const [openIndex, setOpenIndex] = React.useState<number | null>(null);

  const filtered = React.useMemo(
    () =>
      activeCategory === "All"
        ? GALLERY
        : GALLERY.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const lightboxItem: GalleryItem | null =
    openIndex !== null ? (filtered[openIndex] ?? null) : null;
  const lightboxOpen = lightboxItem !== null;

  /* Cyclic navigation through the currently filtered list */
  const navigate = React.useCallback(
    (dir: 1 | -1) => {
      setOpenIndex((current) => {
        if (current === null || filtered.length === 0) return null;
        return (current + dir + filtered.length) % filtered.length;
      });
    },
    [filtered.length]
  );

  /* Body scroll lock while the lightbox is open */
  React.useEffect(() => {
    if (!lightboxOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [lightboxOpen]);

  /* Keyboard controls: Escape closes, arrows navigate */
  React.useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenIndex(null);
      } else if (event.key === "ArrowLeft") {
        navigate(-1);
      } else if (event.key === "ArrowRight") {
        navigate(1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, navigate]);

  return (
    <>
      {/* ================= HERO BAND ================= */}
      <section
        aria-label="Gallery hero"
        className="relative flex min-h-[56vh] items-end overflow-hidden bg-forest-deep"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/palm-canopy-lookup.webp"
            alt="Looking up through the crown of a date palm at a bright sky"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-forest-deep/25" />
          <div
            className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay"
            aria-hidden="true"
          />
        </div>

        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="show"
          className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-36 md:px-8"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-sand"
          >
            <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
            The Gallery
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="mt-5 max-w-3xl font-serif text-5xl font-medium leading-[1.05] text-white text-balance sm:text-6xl lg:text-7xl"
          >
            Beauty, <span className="italic text-sand">framed by nature</span>.
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75"
          >
            Moments from our groves, nurseries and estates — every frame taken
            on our own grounds. Select any photograph to view it enlarged.
          </motion.p>
        </motion.div>
      </section>

      {/* ================= FILTERS + MASONRY GRID ================= */}
      <section aria-label="Gallery photographs" className="bg-cream">
        <div className="mx-auto w-full max-w-7xl px-6 pb-24 pt-14 md:px-8 lg:pb-28">
          {/* Filter + count bar */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter photographs by category"
              className="-mx-6 overflow-x-auto px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:-mx-8 md:px-8 lg:mx-0 lg:px-0"
            >
              <div className="flex w-max items-center gap-3">
                {GALLERY_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => {
                        setActiveCategory(category);
                        setOpenIndex(null);
                      }}
                      className={cn(
                        "shrink-0 whitespace-nowrap rounded-full px-5 py-2.5 text-[0.8rem] font-semibold tracking-wide transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-moss",
                        isActive
                          ? "border border-transparent bg-forest text-cream shadow-lg shadow-forest/25"
                          : "border border-forest/15 bg-white text-ink/70 hover:border-forest/40 hover:text-forest"
                      )}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
            <p
              aria-live="polite"
              className="whitespace-nowrap text-[0.78rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground"
            >
              {filtered.length} {filtered.length === 1 ? "photograph" : "photographs"}
            </p>
          </div>

          {/* Masonry grid — re-keyed per category to replay entrance */}
          <div
            key={activeCategory}
            className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3"
          >
            {filtered.map((item, i) => (
              <motion.div
                key={item.src}
                className="mb-5 break-inside-avoid"
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE, delay: (i % 3) * 0.08 }}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(i)}
                  aria-label={`Open photograph: ${item.title}`}
                  className={cn(
                    "group relative mb-5 w-full break-inside-avoid overflow-hidden rounded-[1.5rem] text-left",
                    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-moss"
                  )}
                >
                  <div className={cn("relative", GRID_ASPECT[item.ratio])}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.07]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-forest-deep/80 via-forest-deep/10 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-100"
                    />

                    {/* Category tag */}
                    <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-md">
                      {item.category}
                    </span>

                    {/* Caption — slides up on hover */}
                    <div className="absolute inset-x-0 bottom-0 translate-y-2 p-6 opacity-80 transition-all duration-500 ease-out group-hover:translate-y-0 group-hover:opacity-100">
                      <span className="block font-serif text-xl font-semibold italic text-white">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[0.7rem] uppercase tracking-[0.18em] text-white/70">
                        {item.caption}
                      </span>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section aria-label="Gallery call to action" className="bg-white">
        <div className="mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-24 text-center md:px-8 md:py-28">
          <SectionHeading
            eyebrow="From Frame to Garden"
            title={
              <>
                Bring these scenes{" "}
                <span className="italic text-moss">home</span>.
              </>
            }
            description="Every photograph is taken on our own grounds. Visit the nursery, meet the palms in person, and let our specialists help you choose the specimen your space deserves."
          />
          <Reveal delay={0.15} className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#/products" className={CTA_PRIMARY}>
              Browse the Collection
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
            <a href="#/contact" className={CTA_OUTLINE}>
              Talk to a Specialist
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* ================= LIGHTBOX ================= */}
      <AnimatePresence>
        {lightboxItem && openIndex !== null && (
          <Lightbox
            key="gallery-lightbox"
            item={lightboxItem}
            position={openIndex}
            total={filtered.length}
            onClose={() => setOpenIndex(null)}
            onNavigate={navigate}
          />
        )}
      </AnimatePresence>
    </>
  );
}
