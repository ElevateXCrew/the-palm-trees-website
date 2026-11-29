"use client";

import * as React from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  ArrowRight,
  Award,
  Gem,
  HeartHandshake,
  Leaf,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  Check,
  ChevronDown,
} from "lucide-react";
import { IMAGES, PRODUCT, PROMISE_STRIP, SHOWCASE, WHY_CHOOSE_US, type View } from "@/lib/site";
import { EASE, fadeUp, heroStagger } from "@/lib/motion";
import { LuxuryButton } from "./luxury-button";
import { Reveal, RevealImage, SectionHeading } from "./reveal";

const whyIcons = {
  quality: Gem,
  selection: Leaf,
  beauty: Sun,
  service: ShieldCheck,
  satisfaction: HeartHandshake,
} as const;

interface PageHomeProps {
  onNavigate: (view: View) => void;
}

export function PageHome({ onNavigate }: PageHomeProps) {
  const reduce = useReducedMotion();
  const heroRef = React.useRef<HTMLDivElement>(null);

  /* Cinematic scroll parallax */
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  const scrollToProductIntro = () => {
    document
      .getElementById("signature")
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      {/* ================= HERO ================= */}
      <section
        ref={heroRef}
        aria-label="Welcome to The Palm Trees"
        className="relative min-h-[100svh] overflow-hidden bg-forest-deep"
      >
        {/* Parallax background */}
        <motion.div
          style={reduce ? undefined : { y: bgY, scale: bgScale }}
          className="absolute inset-0"
        >
          <Image
            src={IMAGES.heroGrove.src}
            alt={IMAGES.heroGrove.alt}
            fill
            priority
            sizes="100vw"
            className="animate-kenburns object-cover object-center"
          />
        </motion.div>

        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-forest-deep/90 via-forest/55 to-forest-deep/15" />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-forest-deep/40" />
        <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" aria-hidden="true" />

        {/* Ambient floating orbs */}
        <div
          aria-hidden="true"
          className="absolute -left-24 top-1/4 h-72 w-72 rounded-full bg-sage/20 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-10 right-1/4 h-64 w-64 rounded-full bg-date-gold/20 blur-[120px]"
        />

        {/* Content */}
        <motion.div
          style={reduce ? undefined : { y: contentY, opacity: contentOpacity }}
          className="relative z-10 mx-auto flex min-h-[100svh] w-full max-w-7xl flex-col justify-center px-6 pb-28 pt-32 md:px-8"
        >
          <motion.div
            variants={reduce ? undefined : heroStagger}
            initial="hidden"
            animate="show"
            className="max-w-3xl"
          >
            <motion.div
              variants={fadeUp}
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/85 backdrop-blur-md"
            >
              <MapPin className="h-3.5 w-3.5 text-date-gold" aria-hidden="true" />
              Dubai · United Arab Emirates
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-7 font-serif text-[2.9rem] font-medium leading-[1.04] text-white sm:text-6xl lg:text-[4.9rem]"
            >
              Nature’s Elegance.
              <span className="mt-2 block italic text-sand">
                Dubai’s Finest Date Palms.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mt-7 max-w-xl text-lg leading-relaxed text-white/80"
            >
              Cultivated under the desert sun and chosen one by one, our date
              palms bring sculptural beauty, living shade and golden harvests
              to the UAE’s most distinguished spaces.
            </motion.p>

            <motion.div
              variants={fadeUp}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <LuxuryButton
                size="lg"
                variant="white"
                onClick={() => onNavigate("products")}
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Explore Our Palm
              </LuxuryButton>
              <LuxuryButton
                size="lg"
                variant="light"
                onClick={() => onNavigate("contact")}
                icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                iconSide="left"
              >
                Contact Us
              </LuxuryButton>
            </motion.div>

            {/* Value stats */}
            <motion.dl
              variants={fadeUp}
              className="mt-14 flex flex-wrap items-center gap-x-10 gap-y-6"
            >
              {[
                ["Hand-selected", "every specimen"],
                ["Nursery-cultivated", "in the UAE"],
                ["White-glove", "delivery & planting"],
              ].map(([a, b]) => (
                <div key={a} className="flex items-baseline gap-2.5">
                  <dt className="sr-only">{a}</dt>
                  <dd className="font-serif text-2xl font-semibold text-white">
                    {a}
                  </dd>
                  <dd className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-white/55">
                    {b}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>
        </motion.div>

        {/* Floating glass badges */}
        <div className="absolute bottom-28 right-10 z-10 hidden flex-col items-end gap-4 lg:flex">
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.8, ease: EASE }}
            className="animate-floaty"
          >
            <div className="flex items-center gap-3.5 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 shadow-2xl shadow-black/20 backdrop-blur-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-date-gold/90 text-forest-deep">
                <Sparkles className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Premium Quality</p>
                <p className="text-xs text-white/60">Graded at the nursery</p>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3, duration: 0.8, ease: EASE }}
            className="animate-floaty-slow"
          >
            <div className="flex items-center gap-3.5 rounded-2xl border border-white/20 bg-white/10 px-5 py-4 shadow-2xl shadow-black/20 backdrop-blur-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage/90 text-forest-deep">
                <Leaf className="h-4.5 w-4.5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">Living Shade</p>
                <p className="text-xs text-white/60">Architecture grown, not built</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.7, duration: 0.8 }}
          onClick={scrollToProductIntro}
          aria-label="Scroll to discover"
          className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 cursor-pointer flex-col items-center gap-1.5 text-white/60 transition-colors hover:text-white sm:flex"
        >
          <span className="text-[0.62rem] font-semibold uppercase tracking-[0.3em]">
            Discover
          </span>
          <ChevronDown className="animate-scroll-cue h-5 w-5" aria-hidden="true" />
        </motion.button>
      </section>

      {/* ================= PROMISE MARQUEE ================= */}
      <section
        aria-label="Our promise"
        className="overflow-hidden border-y border-white/8 bg-forest py-5"
      >
        <div className="animate-marquee flex w-max items-center gap-10">
          {[...PROMISE_STRIP, ...PROMISE_STRIP].map((item, i) => (
            <span
              key={`${item}-${i}`}
              aria-hidden={i >= PROMISE_STRIP.length}
              className="flex items-center gap-10"
            >
              <span className="font-serif text-[1.05rem] italic tracking-wide text-cream/80">
                {item}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-date-gold/80" aria-hidden="true" />
            </span>
          ))}
        </div>
      </section>

      {/* ================= PRODUCT INTRODUCTION ================= */}
      <section id="signature" aria-label="The Signature Date Palm introduction" className="bg-white">
        <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-6 py-24 md:px-8 lg:grid-cols-2 lg:gap-20 lg:py-32">
          {/* Arch composition */}
          <Reveal className="relative mx-auto w-full max-w-[34rem]" y={36}>
            <div
              aria-hidden="true"
              className="absolute -left-5 -top-5 h-full w-full rounded-b-[2.5rem] rounded-t-[16rem] border border-mist"
            />
            <RevealImage
              src={IMAGES.productSpecimen.src}
              alt={IMAGES.productSpecimen.alt}
              className="relative aspect-[4/5] rounded-b-[2.5rem] rounded-t-[16rem] shadow-2xl shadow-forest/20"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            {/* Floating harvest card */}
            <Reveal
              delay={0.5}
              y={20}
              className="absolute -bottom-8 -right-3 sm:right-[-2.5rem]"
            >
              <div className="animate-floaty flex items-center gap-4 rounded-2xl border border-forest/8 bg-white/90 p-4 pr-6 shadow-xl shadow-forest/15 backdrop-blur-md">
                <span className="relative h-[4.5rem] w-[4.5rem] shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={IMAGES.datesYellow.src}
                    alt={IMAGES.datesYellow.alt}
                    fill
                    sizes="72px"
                    className="object-cover"
                  />
                </span>
                <div>
                  <p className="font-serif text-lg font-semibold leading-tight text-forest">
                    Golden Harvest
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Fruit clusters ripening beneath the crown
                  </p>
                </div>
              </div>
            </Reveal>
          </Reveal>

          {/* Copy */}
          <div>
            <SectionHeading
              align="left"
              eyebrow="The Signature Tree"
              title={
                <>
                  An heirloom of the{" "}
                  <span className="italic text-moss">Arabian garden</span>.
                </>
              }
              description={PRODUCT.intro[0]}
              className="!items-start"
            />
            <Reveal delay={0.15} className="mt-8 flex flex-col gap-4">
              {[
                "Nursery-cultivated in the UAE climate for strength and vitality",
                "Hand-graded for crown symmetry and trunk character",
                "Delivered, planted and established by our specialist team",
                "After-care guidance to keep every palm thriving",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3.5">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-mist text-moss">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <p className="text-[0.98rem] leading-relaxed text-ink/80">{point}</p>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.25} className="mt-10 flex flex-wrap items-center gap-4">
              <LuxuryButton
                size="lg"
                onClick={() => onNavigate("products")}
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                Discover the Date Palm
              </LuxuryButton>
              <LuxuryButton
                size="lg"
                variant="outline"
                onClick={() => onNavigate("contact")}
              >
                Request a Visit
              </LuxuryButton>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= WHY CHOOSE US ================= */}
      <section
        aria-label="Why choose The Palm Trees"
        className="bg-mist/60 bg-[radial-gradient(ellipse_at_top,rgba(112,169,130,0.12),transparent_60%)]"
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-24 md:px-8 lg:py-32">
          <SectionHeading
            eyebrow="Why The Palm Trees"
            title={
              <>
                Chosen by those who accept{" "}
                <span className="italic text-moss">nothing ordinary</span>.
              </>
            }
            description="Five promises that shape everything we grow, deliver and plant across the Emirates."
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_US.map((item, i) => {
              const Icon = whyIcons[item.key];
              return (
                <Reveal key={item.key} delay={i * 0.08} className="h-full">
                  <article className="group relative h-full overflow-hidden rounded-[1.75rem] border border-forest/8 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:border-forest/15 hover:shadow-[0_28px_60px_-18px_rgba(18,61,42,0.28)]">
                    <span
                      aria-hidden="true"
                      className="absolute right-7 top-6 font-serif text-4xl font-semibold text-mist transition-colors duration-500 group-hover:text-sage/40"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-forest text-cream transition-all duration-500 group-hover:scale-105 group-hover:bg-moss">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="mt-6 font-serif text-[1.45rem] font-semibold text-forest">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </article>
                </Reveal>
              );
            })}

            {/* Brand quote card */}
            <Reveal delay={0.42} className="h-full">
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-[1.75rem] bg-forest p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_28px_60px_-18px_rgba(11,42,29,0.5)]">
                <div
                  aria-hidden="true"
                  className="absolute -right-14 -top-14 h-44 w-44 rounded-full bg-sage/25 blur-2xl transition-transform duration-700 group-hover:scale-125"
                />
                <blockquote className="relative font-serif text-[1.6rem] font-medium italic leading-snug text-cream">
                  “Rooted in tradition.
                  <br />
                  Grown for tomorrow.”
                </blockquote>
                <div className="relative mt-6 flex items-center gap-3">
                  <Award className="h-4 w-4 text-date-gold" aria-hidden="true" />
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.26em] text-cream/60">
                    The Palm Trees Promise
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= VISUAL SHOWCASE ================= */}
      <section aria-label="Visual showcase" className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-6 py-24 md:px-8 lg:py-32">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Visual Showcase"
              title={
                <>
                  Life beneath the{" "}
                  <span className="italic text-moss">palms</span>.
                </>
              }
              description="A glimpse of the spaces our date palms call home — from quiet private gardens to golden nursery rows."
            />
            <Reveal delay={0.2}>
              <LuxuryButton
                variant="outline"
                onClick={() => onNavigate("gallery")}
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                View the Collection
              </LuxuryButton>
            </Reveal>
          </div>

          <div className="mt-14 grid auto-rows-[170px] grid-cols-2 gap-4 sm:auto-rows-[200px] md:auto-rows-[230px] md:grid-cols-4">
            {SHOWCASE.map((item, i) => (
              <Reveal
                key={item.title}
                delay={i * 0.06}
                className={item.span}
                y={24}
              >
                <figure className="group relative h-full w-full cursor-pointer overflow-hidden rounded-[1.4rem]">
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    fill
                    sizes="(max-width: 768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-forest-deep/75 via-forest-deep/5 to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-95"
                  />
                  <figcaption className="absolute inset-x-0 bottom-0 translate-y-1.5 p-5 transition-transform duration-500 group-hover:translate-y-0">
                    <p className="font-serif text-lg font-semibold italic text-white">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-white/65 opacity-0 transition-all duration-500 group-hover:opacity-100">
                      {item.caption}
                    </p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PREMIUM CTA ================= */}
      <section aria-label="Get in touch" className="relative overflow-hidden bg-forest-deep">
        <div className="absolute inset-0">
          <Image
            src={IMAGES.plantation.src}
            alt={IMAGES.plantation.alt}
            fill
            loading="eager"
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-forest-deep/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/60 via-transparent to-forest-deep/70" />
          <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" aria-hidden="true" />
        </div>

        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-28 text-center md:py-36">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-sand">
              <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
              Begin Your Landscape
              <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.1] text-white text-balance sm:text-5xl lg:text-6xl">
              Bring Timeless Natural Beauty{" "}
              <span className="italic text-sand">to Your Space.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Tell us about your garden, estate or project — our specialists
              will help you choose the palm, and handle everything else.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-10 flex flex-wrap justify-center gap-4">
            <LuxuryButton
              size="lg"
              variant="white"
              onClick={() => onNavigate("contact")}
              icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Get in Touch
            </LuxuryButton>
            <LuxuryButton
              size="lg"
              variant="light"
              onClick={() => onNavigate("products")}
            >
              Explore the Products
            </LuxuryButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
