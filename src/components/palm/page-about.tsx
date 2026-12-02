"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Compass,
  Flower2,
  HeartHandshake,
  Images,
  Phone,
  Quote,
  Sprout,
  Target,
  ThumbsUp,
  UserCheck,
  type LucideIcon,
} from "lucide-react";
import { IMAGES, SITE, WHY_CHOOSE_US } from "@/lib/site";
import { fadeUp, heroStagger } from "@/lib/motion";
import { LuxuryButton } from "./luxury-button";
import { Reveal, RevealImage, SectionHeading } from "./reveal";

const whyIcons: Record<string, LucideIcon> = {
  quality: BadgeCheck,
  selection: Sprout,
  beauty: Flower2,
  service: UserCheck,
  satisfaction: ThumbsUp,
};

const STORY_CHAPTERS = [
  {
    chapter: "Chapter I",
    title: "The Grove",
    text: "It began with rows of palms under desert sun — and a conviction that the region's most iconic tree deserved a house of its own. Not a warehouse, not a catalogue: a place where each palm is known, walked past and looked in the eye before it is ever offered.",
    image: IMAGES.plantation,
  },
  {
    chapter: "Chapter II",
    title: "The Craft",
    text: "Over seasons of cultivation we learned the quiet disciplines: reading a crown's balance, judging trunk character, watering deep instead of often. Craft, for us, is simply attention repeated daily — until every specimen that carries our name has earned it.",
    image: IMAGES.nurseryAvenue,
  },
  {
    chapter: "Chapter III",
    title: "The House",
    text: "Today The Palm Trees serves Dubai's most discerning gardens, estates and landscapes — from the first consultation through white-glove delivery, expert planting and long after-care. One tree or a full avenue, the standard never changes.",
    image: IMAGES.heroGrove,
  },
] as const;

const VALUES = [
  {
    icon: Target,
    label: "Our Mission",
    title: "Cultivate honestly. Deliver completely.",
    text: "To place the region's most iconic tree — grown with patience and selected with care — in the spaces where people live, gather and rest. And to stand behind every palm we plant.",
  },
  {
    icon: Compass,
    label: "Our Vision",
    title: "A Dubai anchored in green.",
    text: "We imagine a city where every significant garden, avenue and courtyard carries the signature of a healthy, beautifully grown date palm — a living link between heritage and modern life.",
  },
] as const;

export function PageAbout() {
  return (
    <>
      {/* ================= HERO BAND ================= */}
      <section
        aria-label="About hero"
        className="relative flex min-h-[62vh] items-end overflow-hidden bg-forest-deep"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/about-aerial-grove.webp"
            alt="Aerial view of neat rows of date palm trees in a desert plantation"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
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
            About The Palm Trees
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="mt-5 max-w-3xl font-serif text-5xl font-medium leading-[1.05] text-white text-balance sm:text-6xl lg:text-7xl"
          >
            Rooted in the desert.{" "}
            <span className="italic text-sand">Growing for Dubai.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75"
          >
            {SITE.description}
          </motion.p>
        </motion.div>
      </section>

      {/* ================= BRAND INTRODUCTION ================= */}
      <section aria-label="Brand introduction" className="bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-6 py-20 md:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who We Are"
              title={
                <>
                  A palm house,{" "}
                  <span className="italic text-moss">not a warehouse</span>.
                </>
              }
              description="The Palm Trees exists for one tree — and for the people who want it grown well."
            />
            <Reveal delay={0.15}>
              <p className="mt-6 leading-[1.85] text-ink/80">
                Many suppliers sell palms. We raise them. Every specimen in our
                collection is cultivated in the UAE climate, hardened under the
                same sun it will live under, and inspected by the same team
                from seedling to delivery. That continuity is the whole
                philosophy: no hand-offs, no surprises, no shortcuts.
              </p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="mt-5 leading-[1.85] text-ink/80">
                We work with private homeowners, landscape architects,
                developers and hospitality groups across Dubai and the wider
                Emirates — always with the same promise: honest counsel,
                beautiful specimens, and service that does not end at the
                planting hole.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
              <LuxuryButton
                onClick={() => {
                  window.location.hash = "#/products";
                }}
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Explore the Collection
              </LuxuryButton>
              <LuxuryButton
                variant="outline"
                onClick={() => {
                  window.location.hash = "#/contact";
                }}
                icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                iconSide="left"
              >
                Meet the Team
              </LuxuryButton>
            </Reveal>
          </div>

          <RevealImage
            src="/images/deglet-noor-palm.webp"
            alt="Elegant Deglet Noor date palm with golden date clusters"
            className="relative mx-auto aspect-[4/5] w-full max-w-[34rem] rounded-b-[2.5rem] rounded-t-[16rem] shadow-2xl shadow-forest/20"
            sizes="(max-width: 1024px) 100vw, 40vw"
            delay={0.1}
          />
        </div>
      </section>

      {/* ================= OUR STORY ================= */}
      <section
        aria-label="Our story"
        className="bg-cream bg-[radial-gradient(ellipse_at_top,rgba(112,169,130,0.1),transparent_55%)]"
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Our Story"
            title={
              <>
                Three chapters,{" "}
                <span className="italic text-moss">one standard</span>.
              </>
            }
            description="The story of The Palm Trees is the story of a single tree, taken seriously."
          />

          <div className="mt-16 space-y-16 lg:space-y-20">
            {STORY_CHAPTERS.map((chapter, i) => (
              <Reveal key={chapter.chapter} delay={0.05}>
                <div
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                    i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                  }`}
                >
                  <div className="relative">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-10 left-0 select-none font-serif text-[6rem] font-semibold leading-none text-mist lg:text-[8rem]"
                    >
                      {chapter.chapter.split(" ")[1]}
                      <span className="text-sand">.</span>
                    </span>
                    <div className="relative">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-moss">
                        {chapter.chapter}
                      </p>
                      <h3 className="mt-3 font-serif text-4xl font-semibold text-forest">
                        {chapter.title}
                      </h3>
                      <p className="mt-5 max-w-xl leading-[1.85] text-ink/80">
                        {chapter.text}
                      </p>
                    </div>
                  </div>
                  <RevealImage
                    src={chapter.image.src}
                    alt={chapter.image.alt}
                    className="aspect-[16/10] rounded-[2rem] shadow-xl shadow-forest/15"
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    delay={0.12}
                  />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section aria-label="Mission and vision" className="bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-20 md:px-8 lg:grid-cols-2 lg:py-28">
          {VALUES.map((value, i) => (
            <Reveal key={value.label} delay={i * 0.12} className="h-full">
              <article className="group relative h-full overflow-hidden rounded-[1.75rem] border border-forest/10 bg-cream p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-forest/25 hover:shadow-[0_28px_55px_-18px_rgba(18,61,42,0.28)] md:p-10">
                <div
                  aria-hidden="true"
                  className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-mist/70 blur-2xl transition-transform duration-700 group-hover:scale-125"
                />
                <div className="relative">
                  <span className="inline-flex items-center gap-3 text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-moss">
                    <value.icon className="h-4 w-4 text-date-gold" aria-hidden="true" />
                    {value.label}
                  </span>
                  <h3 className="mt-4 font-serif text-3xl font-semibold leading-snug text-forest">
                    {value.title}
                  </h3>
                  <p className="mt-4 leading-[1.8] text-ink/75">{value.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section
        aria-label="Why choose The Palm Trees"
        className="bg-mist/60 bg-[radial-gradient(ellipse_at_bottom,rgba(112,169,130,0.12),transparent_60%)]"
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Why Choose Us"
            title={
              <>
                The Palm Trees{" "}
                <span className="italic text-moss">difference</span>.
              </>
            }
            description="Five commitments that shape every specimen, every delivery and every relationship."
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {WHY_CHOOSE_US.filter((item) => item.key !== "delivery").map(
              (item, i) => {
              const Icon = whyIcons[item.key] ?? Flower2;
              return (
                <Reveal key={item.key} delay={i * 0.08} className="h-full">
                  <article className="group h-full rounded-[1.5rem] border border-forest/8 bg-white p-6 text-center transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-16px_rgba(18,61,42,0.25)] lg:p-7">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-moss transition-all duration-500 group-hover:bg-forest group-hover:text-cream">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-serif text-[1.25rem] font-semibold text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[0.88rem] leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section
        aria-label="Get in touch"
        className="relative overflow-hidden bg-forest-deep"
      >
        <div className="absolute inset-0">
          <Image
            src={IMAGES.heroGrove.src}
            alt={IMAGES.heroGrove.alt}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-forest-deep/85" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-transparent to-forest-deep/80" />
          <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" aria-hidden="true" />
        </div>

        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-10 text-center md:py-12">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-sand">
              <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
              Begin the Conversation
              <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-4 font-serif text-4xl font-medium leading-[1.12] text-white text-balance sm:text-5xl">
              Come walk the rows{" "}
              <span className="italic text-sand">with us</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-3 max-w-xl text-lg leading-relaxed text-white/75">
              The best way to understand The Palm Trees is to stand among the palms.
              Arrange a nursery visit, or simply tell us about the space you
              are dreaming of.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-6 flex flex-wrap justify-center gap-4">
            <LuxuryButton
              size="lg"
              variant="white"
              onClick={() => {
                window.location.hash = "#/contact";
              }}
              icon={<Phone className="h-4 w-4" aria-hidden="true" />}
              iconSide="left"
            >
              Get in Touch
            </LuxuryButton>
            <LuxuryButton
              size="lg"
              variant="light"
              onClick={() => {
                window.location.hash = "#/gallery";
              }}
              icon={<Images className="h-4 w-4" aria-hidden="true" />}
              iconSide="left"
            >
              See the Gallery
            </LuxuryButton>
          </Reveal>
        </div>
      </section>

      {/* ================= IMAGE COLLAGE & QUOTE ================= */}
      <section aria-label="Philosophy" className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-28">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="grid grid-cols-2 gap-4 lg:col-span-5">
              <RevealImage
                src="/images/palm-canopy-lookup.webp"
                alt="Looking up through a canopy of date palm fronds"
                className="aspect-[3/4] rounded-[1.5rem] shadow-lg shadow-forest/15"
                sizes="(max-width: 1024px) 45vw, 20vw"
              />
              <RevealImage
                src="/images/sukkari-palm.webp"
                alt="Golden Sukkari date palm laden with fruit"
                className="mt-8 aspect-[3/4] rounded-[1.5rem] shadow-lg shadow-forest/15"
                sizes="(max-width: 1024px) 45vw, 20vw"
                delay={0.15}
              />
            </div>
            <Reveal delay={0.1} className="lg:col-span-7">
              <Quote
                className="h-8 w-8 text-date-gold"
                aria-hidden="true"
              />
              <blockquote className="mt-5 font-serif text-3xl font-medium leading-[1.3] text-forest text-balance md:text-4xl">
                We do not grow many things. We grow one thing,{" "}
                <span className="italic text-moss">extraordinarily well</span>{" "}
                — and we deliver it the way we would want it delivered to our
                own garden.
              </blockquote>
              <p className="mt-6 text-[0.8rem] font-semibold uppercase tracking-[0.24em] text-muted-foreground">
                The Palm Trees Promise
              </p>
            </Reveal>
          </div>
        </div>
      </section>

    </>
  );
}
