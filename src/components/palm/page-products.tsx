"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Images, Leaf, Sprout } from "lucide-react";
import { IMAGES } from "@/lib/site";
import { fadeUp, heroStagger } from "@/lib/motion";
import { LuxuryButton } from "./luxury-button";
import { Reveal, SectionHeading } from "./reveal";

/* Products currently offered — each links to a data-driven detail page. */
const COLLECTION_CARDS = [
  {
    slug: "pakistani-washington",
    name: "Pakistani Washington Palm",
    epithet: "Strength & Beauty",
    latin: "Washingtonia (Pakistani selection)",
    short:
      "Tall, fast-growing statement palm with a sturdy trunk and fan-shaped leaves — from 450 AED (1 m trunk height) to 3,600 AED.",
    image: { src: "/Pakistani-Washington-Palm.png", alt: "Pakistani Washington palm trees" },
    tag: "From 450 AED",
    go: "#/products/pakistani-washington",
  },
  {
    slug: "coconut-palm",
    name: "Coconut Palm Tree",
    epithet: "Tropical Shade",
    latin: "Cocos nucifera",
    short:
      "The signature palm of warm coastlines — arching fronds and instant tropical character, from 1,600 AED (1 M trunk height) to 6,400 AED.",
    image: { src: "/Coconut-Palm-Tree.png", alt: "Coconut palm tree" },
    tag: "From 1,600 AED",
    go: "#/products/coconut-palm",
  },
  {
    slug: "olive-tree",
    name: "Olive Tree",
    epithet: "Mediterranean Heritage",
    latin: "Olea europaea",
    short:
      "A Mediterranean classic with silvery foliage and a sculptural trunk — a long-lived feature tree for courtyards and entrances.",
    image: { src: "/Olive-Tree.png", alt: "Olive tree" },
    tag: "9,500 AED",
    go: "#/products/olive-tree",
  },
  {
    slug: "date-palm",
    name: "Phoenix Dactylifera “Date Palm”",
    epithet: "Timeless Abundance",
    latin: "Phoenix dactylifera",
    short:
      "The classic date palm of the region — feathery blue-green fronds, a diamond-scarred trunk and sweet, edible dates. From 650 AED (1 m trunk height) to 2,200 AED.",
    image: { src: "/Phoenix-Dactylifera.png", alt: "Phoenix dactylifera date palm tree" },
    tag: "From 650 AED",
    go: "#/products/date-palm",
  },
  {
    slug: "spanish-washington",
    name: "Spanish Washington Palm Trees",
    epithet: "Elegant Height",
    latin: "Washingtonia (Spanish selection)",
    short:
      "Fast-growing palm with a tall, slender trunk and lush fan-shaped leaves — from 750 AED (1 m trunk height) to 6,000 AED.",
    image: { src: "/Spanish-Washington-Palm-Trees.png", alt: "Spanish Washington palm trees" },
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
    image: { src: "/Wax-Palm-Tree.png", alt: "Wax palm tree" },
    tag: "From 600 AED",
    go: "#/products/wax-palm",
  },
];

export function PageProducts() {
  return (
    <>
      {/* ================= HERO BAND ================= */}
      <section
        aria-label="Products hero"
        className="relative flex min-h-[58vh] items-end overflow-hidden bg-forest-deep"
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
          className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-36 md:px-8"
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
            className="mt-5 max-w-3xl font-serif text-5xl font-medium leading-[1.05] text-white text-balance sm:text-6xl lg:text-7xl"
          >
            The Collection.{" "}
            <span className="italic text-sand">One standard.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75"
          >
            Every tree we supply is sourced, delivered and installed to one
            standard. Talk to our team for current stock, heights and
            quotations.
          </motion.p>
        </motion.div>
      </section>

      {/* ================= PRODUCT GRID ================= */}
      <section aria-label="Available products" className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-24">
          <SectionHeading
            eyebrow="Now Offering"
            title={
              <>
                Palms ready for{" "}
                <span className="italic text-moss">delivery.</span>
              </>
            }
            description="Statement palms with trunk height customisation — every tree sourced, delivered and installed to one standard."
          />
          <div className="mt-14 flex flex-wrap gap-7">
            {COLLECTION_CARDS.map((card) => (
              <Reveal key={card.slug} className="w-full max-w-sm">
                <article className="group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-forest/10 bg-cream/60 transition-all duration-400 hover:-translate-y-1 hover:border-forest/25 hover:shadow-[0_22px_48px_-20px_rgba(18,61,42,0.3)]">
                  <div className="relative aspect-[4/3] overflow-hidden">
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
                  </div>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="font-serif text-2xl font-semibold text-forest">
                      {card.name}
                    </h3>
                    <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-moss/80">
                      {card.epithet}
                    </p>
                    <p className="mt-1 font-serif text-sm italic text-muted-foreground">
                      {card.latin}
                    </p>
                    <p className="mt-3 flex-1 text-[0.92rem] leading-relaxed text-muted-foreground">
                      {card.short}
                    </p>
                    <LuxuryButton
                      variant="outline"
                      size="sm"
                      className="mt-6 self-start"
                      icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                      onClick={() => {
                        window.location.hash = card.go;
                      }}
                    >
                      View Details
                    </LuxuryButton>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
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
