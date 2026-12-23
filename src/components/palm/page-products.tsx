"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Images, Leaf, MessageCircle, Search, Sprout } from "lucide-react";
import { IMAGES, SITE } from "@/lib/site";
import { PRODUCT_DETAILS } from "@/lib/product-details";
import { fadeUp, heroStagger } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { LuxuryButton } from "./luxury-button";
import { Reveal, SectionHeading } from "./reveal";

/* Products currently offered — each links to a data-driven detail page. */
export const COLLECTION_CARDS = [
  {
    slug: "date-palm",
    name: "Date Palm Tree",
    epithet: "Timeless Abundance",
    latin: "Phoenix dactylifera",
    short:
      "The classic date palm of the region — feathery blue-green fronds, a diamond-scarred trunk and sweet, edible dates. From 650 AED (1 m trunk height) to 2,200 AED.",
    image: { src: "/Phoenix-Dactylifera.webp", alt: "Phoenix dactylifera date palm tree" },
    tag: "From 650 AED",
    go: "#/products/date-palm",
  },
  {
    slug: "dry-date-trunk",
    name: "Dry Date Trunk",
    epithet: "Raw Character",
    latin: "Phoenix Dactylifera (cut trunks)",
    short:
      "Authentic date palm trunk sections for edging, planters, pillars and sculptural landscape features —4 m sections at450 AED.",
    image: {
      src: "/Dry date palm trunks/Dry-date-palm-trunks.webp",
      alt: "Dry date palm trunk sections",
    },
    tag: "450 AED",
    go: "#/products/dry-date-trunk",
  },
  {
    slug: "dry-date-palm-tree-trunk",
    name: "Dry Date Palm Tree Trunk",
    epithet: "Raw Character",
    latin: "Phoenix Dactylifera (cut trunks)",
    short:
      "Authentic date palm trunk sections for edging, planters, pillars and sculptural landscape features — 3 m sections at 250 AED.",
    image: {
      src: "/Dry Date Palm Tree Trunk/dry-date-palm-tree-trunk.webp",
      alt: "Dry date palm tree trunk sections",
    },
    tag: "250 AED",
    go: "#/products/dry-date-palm-tree-trunk",
  },
  {
    slug: "date-palm-2",
    name: "Date Palm",
    epithet: "Timeless Abundance",
    latin: "Phoenix dactylifera",
    short:
      "The classic date palm of the region — feathery blue-green fronds, a diamond-scarred trunk and sweet, edible dates.3,000 AED at3 m trunk height.",
    image: { src: "/Date-Palm/Date-Palm.webp", alt: "Date palm tree" },
    tag: "3,000 AED",
    go: "#/products/date-palm-2",
  },
  {
    slug: "coconut-palm",
    name: "Coconut Palm Tree",
    epithet: "Tropical Shade",
    latin: "Cocos nucifera",
    short:
      "The signature palm of warm coastlines — arching fronds and instant tropical character, from 1,600 AED (1 M trunk height) to 6,400 AED.",
    image: { src: "/coconut palm tree/coconut palm tree.webp", alt: "Coconut palm tree" },
    tag: "From 1,600 AED",
    go: "#/products/coconut-palm",
  },
  {
    slug: "coconut-palm-2",
    name: "Coconut Palm Plant",
    epithet: "Tropical Shade",
    latin: "Cocos nucifera",
    short:
      "The signature palm of warm coastlines — arching fronds and instant tropical character, from 250 AED (1 M trunk height) to 880 AED.",
    image: { src: "/Coconut-Palm-Tree.webp", alt: "Coconut palm tree" },
    tag: "From 250 AED",
    go: "#/products/coconut-palm-2",
  },
  {
    slug: "olive-tree",
    name: "Olive Tree",
    epithet: "Mediterranean Heritage",
    latin: "Olea europaea",
    short:
      "A Mediterranean classic with silvery foliage and a sculptural trunk — a long-lived feature tree for courtyards and entrances.",
    image: { src: "/Olive-Tree.webp", alt: "Olive tree" },
    tag: "9,500 AED",
    go: "#/products/olive-tree",
  },
  {
    slug: "pakistani-washington",
    name: "Pakistani Washington Palm",
    epithet: "Strength & Beauty",
    latin: "Washingtonia (Pakistani selection)",
    short:
      "Tall, fast-growing statement palm with a sturdy trunk and fan-shaped leaves — from 450 AED (1 m trunk height) to 3,600 AED.",
    image: { src: "/Pakistani-Washington-Palm.webp", alt: "Pakistani Washington palm trees" },
    tag: "From 450 AED",
    go: "#/products/pakistani-washington",
  },
  {
    slug: "spanish-washington",
    name: "Spanish Washington Palm Trees",
    epithet: "Elegant Height",
    latin: "Washingtonia (Spanish selection)",
    short:
      "Fast-growing palm with a tall, slender trunk and lush fan-shaped leaves — from 750 AED (1 m trunk height) to 6,000 AED.",
    image: { src: "/Spanish-Washington-Palm-Trees.webp", alt: "Spanish Washington palm trees" },
    tag: "From 750 AED",
    go: "#/products/spanish-washington",
  },
  {
    slug: "wax-palm",
    name: "Wax Palm Tree",
    epithet: "Architectural Calm",
    latin: "Wax palm selection",
    short:
      "A clean, architectural palm supplied at 1 M – 5 M trunk heights — from 600 AED (1 M trunk height) to 3,000 AED.",
    image: { src: "/Wax-Palm-Tree.webp", alt: "Wax palm tree" },
    tag: "From 600 AED",
    go: "#/products/wax-palm",
  },
  {
    slug: "bismarck-palm",
    name: "Bismarck Palm",
    epithet: "Silver Majesty",
    latin: "Bismarckia nobilis",
    short:
      "A magnificent fan palm with striking silver-blue fronds and a stately trunk — a bold sculptural feature. Priced at 3,600 AED per meter.",
    image: { src: "/Bismarck-Palm.webp", alt: "Bismarck palm tree" },
    tag: "3,600 AED / m",
    go: "#/products/bismarck-palm",
  },
];

type CollectionCard = (typeof COLLECTION_CARDS)[number];

/* Card with the trunk-height price filter (same as the detail page). */
function ProductCard({ card }: { card: CollectionCard }) {
  const section = PRODUCT_DETAILS.find((d) => d.slug === card.slug)?.sections.find(
    (s) => s.kind === "pricing"
  );
  const rows = section?.kind === "pricing" ? section.rows : [];
  const [size, setSize] = useState(0);
  const active = rows.length > 0 ? Math.min(size, rows.length - 1) : 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-forest/10 bg-cream/60 transition-all duration-400 hover:-translate-y-1 hover:border-forest/25 hover:shadow-[0_22px_48px_-20px_rgba(18,61,42,0.3)]">
      <button
        type="button"
        onClick={() => {
          window.location.hash = card.go;
        }}
        aria-label={`View details: ${card.name}`}
        className="relative block aspect-[4/5] w-full cursor-pointer overflow-hidden"
      >
        <Image
          src={card.image.src}
          alt={card.image.alt}
          fill
          sizes="(min-width: 1024px) 24rem, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-forest">
          {card.tag}
        </span>
      </button>
      <div className="flex flex-1 flex-col p-4.5">
        <h3 className="font-serif text-xl font-semibold leading-snug text-forest sm:text-2xl">
          {card.name}
        </h3>
        <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-moss/80">
          {card.epithet}
        </p>

        {/* Size filter + price */}
        {rows.length > 0 ? (
          <div className="mt-3.5">
            <p className="text-[0.58rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Trunk Height
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {rows.map((r, i) => (
                <button
                  key={r.height}
                  type="button"
                  onClick={() => setSize(i)}
                  aria-pressed={i === active}
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-xs font-semibold transition-all duration-200",
                    i === active
                      ? "border-forest bg-forest text-cream"
                      : "border-forest/20 bg-white text-forest hover:border-forest/50 hover:bg-mist/50"
                  )}
                >
                  {r.height}
                </button>
              ))}
            </div>
            <p className="mt-3 font-serif text-2xl font-semibold text-forest">
              {rows[active].price}
            </p>
          </div>
        ) : (
          <p className="mt-3.5 font-serif text-2xl font-semibold text-forest">
            {card.tag}
          </p>
        )}

        <div className="mt-auto flex flex-wrap gap-3 pt-4">
          <LuxuryButton
            variant="outline"
            size="sm"
            icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            onClick={() => {
              window.location.hash = card.go;
            }}
          >
            View Details
          </LuxuryButton>
          <LuxuryButton
            size="sm"
            icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
            iconSide="left"
            onClick={() =>
              window.open(
                `${SITE.phoneHref}?text=${encodeURIComponent(
                  `Hello The Palm Trees, I would like to order ${card.name}. My required trunk height, quantity and project location are:`
                )}`,
                "_blank",
                "noopener,noreferrer"
              )
            }
          >
            Order Now
          </LuxuryButton>
        </div>
      </div>
    </article>
  );
}

export function PageProducts() {
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const filtered = q
    ? COLLECTION_CARDS.filter((card) =>
        [card.name, card.epithet, card.latin, card.short, card.slug]
          .join(" ")
          .toLowerCase()
          .includes(q)
      )
    : COLLECTION_CARDS;

  return (
    <>
      {/* ================= HERO BAND ================= */}
      <section
        aria-label="Products hero"
        className="relative flex min-h-[40vh] items-end overflow-hidden bg-forest-deep"
      >
        <div className="absolute inset-0">
          <Image
            src={IMAGES.heroGrove.src}
            alt={IMAGES.heroGrove.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_55%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-forest-deep/25" />
          <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" aria-hidden="true" />
        </div>

        <motion.div
          variants={heroStagger}
          initial="hidden"
          animate="show"
          className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-10 pt-28 md:px-8"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-sand"
          >
            <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
            The Collection
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.05] text-white text-balance sm:text-5xl lg:text-6xl"
          >
            The Collection.{" "}
            <span className="italic text-sand">One standard.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            Every tree we supply is sourced, delivered and installed to one
            standard. Talk to our team for current stock, heights and
            quotations.
          </motion.p>
        </motion.div>
      </section>

      {/* ================= PRODUCT GRID ================= */}
      <section aria-label="Available products" className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-6 py-10 md:px-8 lg:py-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              align="left"
              eyebrow="Now Offering"
              title={
                <>
                  Palms ready for{" "}
                  <span className="italic text-moss">delivery.</span>
                </>
              }
            />

            {/* Search bar */}
            <div className="relative w-full sm:max-w-xs lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search palms — coconut, date, wax…"
                aria-label="Search products"
                className="h-13 w-full rounded-full border border-forest/15 bg-cream/60 pl-12 pr-5 text-[0.95rem] text-forest transition-all duration-300 placeholder:text-muted-foreground/70 focus:border-forest/40 focus:bg-white focus:outline-none focus:ring-4 focus:ring-mist"
              />
            </div>
          </div>
          {filtered.length === 0 ? (
            <p className="mt-14 rounded-2xl border border-forest/10 bg-cream/60 px-6 py-10 text-center text-muted-foreground">
              No products found for “{query.trim()}” — try coconut, date, wax
              or washington.
            </p>
          ) : (
            <div className="mt-8 flex flex-wrap gap-5">
              {filtered.map((card) => (
                <Reveal key={card.slug} className="w-full max-w-sm self-stretch">
                  <ProductCard card={card} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ================= INTRO STRIP ================= */}
      <section aria-label="Collection introduction" className="bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-14 md:grid-cols-3 md:px-8">
          {[
            {
              icon: Leaf,
              title: "Nursery Grown",
              text: "Every specimen is grown on under UAE sun and inspected row by row before it carries our name.",
            },
            {
              icon: Sprout,
              title: "Site-Matched Advice",
              text: "We advise on species, size, planting methods and aftercare for each landscape.",
            },
            {
              icon: Images,
              title: "Specimens on Request",
              text: "Exact heights, ages and availability are confirmed personally with our team at enquiry.",
            },
          ].map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08}>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-moss">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-serif text-xl font-semibold text-forest">
                    {item.title}
                  </h2>
                  <p className="mt-1.5 text-[0.92rem] leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
