"use client";

import * as React from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Phone,
  Sun,
  Droplets,
  ThermometerSun,
  Grape,
  Landmark,
  Wind,
  Crown,
  Candy,
  Feather,
  Shield,
  ScrollText,
  Check,
  BadgeInfo,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { IMAGES, type View } from "@/lib/site";
import { CARE_STEPS, getRelatedProducts, type FeatureKey, type Product } from "@/lib/products";
import { EASE } from "@/lib/motion";
import { LuxuryButton } from "./luxury-button";
import { Reveal, RevealImage, SectionHeading } from "./reveal";
import { cn } from "@/lib/utils";

const featureIcons: Record<FeatureKey, LucideIcon> = {
  sun: Sun,
  water: Droplets,
  heat: ThermometerSun,
  fruit: Grape,
  form: Landmark,
  shade: Wind,
  crown: Crown,
  sweet: Candy,
  grace: Feather,
  hardy: Shield,
  heritage: ScrollText,
};

interface PageProductProps {
  product: Product;
  onNavigate: (view: View, slug?: string) => void;
}

export function PageProduct({ product, onNavigate }: PageProductProps) {
  const reduce = useReducedMotion();
  const [active, setActive] = React.useState(0);
  const related = React.useMemo(
    () => getRelatedProducts(product.slug, 3),
    [product.slug]
  );

  const scrollTo = (id: string) => {
    document
      .getElementById(id)
      ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      {/* ================= HERO BAND ================= */}
      <section
        aria-label={`${product.name} hero`}
        className="relative flex min-h-[62vh] items-end overflow-hidden bg-forest-deep"
      >
        <div className="absolute inset-0">
          <Image
            src={product.card.src}
            alt={product.card.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_55%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-deep via-forest-deep/55 to-forest-deep/25" />
          <div className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay" aria-hidden="true" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-36 md:px-8">
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 34 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          >
            <button
              onClick={() => onNavigate("products")}
              className="group mb-6 inline-flex cursor-pointer items-center gap-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60 transition-colors duration-300 hover:text-white"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              The Collection
            </button>
            <h1 className="mt-2 font-serif text-5xl font-medium leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              {product.name}
            </h1>
            <p className="mt-3 font-serif text-xl italic text-white/70">
              {product.latin}
            </p>
            <p className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-cream backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-sand" aria-hidden="true" />
              {product.epithet}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= PRODUCT HERO SPLIT ================= */}
      <section aria-label="Product overview" className="bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-14 px-6 py-20 md:px-8 lg:grid-cols-2 lg:gap-20 lg:py-28">
          {/* Image side */}
          <Reveal className="relative order-2 mx-auto w-full max-w-[34rem] lg:order-1" y={36}>
            <div
              aria-hidden="true"
              className="absolute -left-5 -top-5 h-full w-full rounded-b-[2.5rem] rounded-t-[16rem] border border-mist"
            />
            <RevealImage
              src={product.gallery[0].src}
              alt={product.gallery[0].alt}
              className="relative aspect-[4/5] rounded-b-[2.5rem] rounded-t-[16rem] shadow-2xl shadow-forest/20"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
            <Reveal delay={0.45} y={20} className="absolute -right-3 top-14 sm:-right-8">
              <div className="animate-floaty max-w-[13rem] rounded-2xl border border-white/30 bg-forest/85 px-5 py-4 text-cream shadow-xl shadow-forest/30 backdrop-blur-md">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.28em] text-sand">
                  Nursery Cultivated
                </p>
                <p className="mt-1.5 font-serif text-lg italic">
                  {product.epithet}
                </p>
              </div>
            </Reveal>
          </Reveal>

          {/* Copy side */}
          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="Product Overview"
              title={
                <>
                  {product.epithet}{" "}
                  <span className="italic text-moss">— cultivated by hand.</span>
                </>
              }
              description={product.intro[0]}
              className="!items-start"
            />
            <Reveal delay={0.15}>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                {product.intro[1]}
              </p>
            </Reveal>

            <Reveal delay={0.22} className="mt-8 flex flex-wrap gap-3">
              {product.quickFacts.map((fact) => (
                <span
                  key={fact.label}
                  className="inline-flex items-center gap-2 rounded-full border border-forest/12 bg-mist/60 px-4 py-2 text-[0.82rem] text-forest"
                >
                  <span className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-moss">
                    {fact.label}
                  </span>
                  <span className="h-3 w-px bg-forest/20" aria-hidden="true" />
                  <span className="font-medium">{fact.value}</span>
                </span>
              ))}
            </Reveal>

            <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
              <LuxuryButton
                size="lg"
                onClick={() => onNavigate("contact")}
                icon={<Phone className="h-4 w-4" aria-hidden="true" />}
                iconSide="left"
              >
                Enquire Now
              </LuxuryButton>
              <LuxuryButton
                size="lg"
                variant="outline"
                onClick={() => scrollTo("gallery")}
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                View Gallery
              </LuxuryButton>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= IMAGE GALLERY ================= */}
      <section
        id="gallery"
        aria-label="Product image gallery"
        className="bg-cream"
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Product Gallery"
              title={
                <>
                  Every angle,{" "}
                  <span className="italic text-moss">a study in grace</span>.
                </>
              }
            />
            <Reveal delay={0.15}>
              <p className="font-serif text-lg italic text-forest/60" aria-live="polite">
                {String(active + 1).padStart(2, "0")}
                <span className="mx-1.5 text-forest/30">/</span>
                {String(product.gallery.length).padStart(2, "0")}
                <span className="mx-3 h-px w-8 bg-forest/25 align-middle" aria-hidden="true" />
                <span className="text-forest">{product.gallery[active].title}</span>
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-10">
            <div
              className="group relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] shadow-xl shadow-forest/15 sm:aspect-[16/9]"
              role="tabpanel"
              aria-label={product.gallery[active].title}
            >
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={active}
                  className="absolute inset-0"
                  initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 1.045 }}
                  animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <Image
                    src={product.gallery[active].src}
                    alt={product.gallery[active].alt}
                    fill
                    priority={active === 0}
                    sizes="(max-width: 1280px) 100vw, 1152px"
                    className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-forest-deep/70 to-transparent p-6">
                <div className="translate-y-1 transition-transform duration-500 group-hover:translate-y-0">
                  <p className="font-serif text-xl font-semibold italic text-white">
                    {product.gallery[active].title}
                  </p>
                  <p className="mt-0.5 text-[0.72rem] font-medium uppercase tracking-[0.2em] text-white/70">
                    {product.gallery[active].note}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Thumbnails */}
          <Reveal delay={0.2} className="mt-5">
            <div
              role="tablist"
              aria-label="Gallery thumbnails"
              className="grid grid-cols-5 gap-3 sm:gap-4"
            >
              {product.gallery.map((item, i) => (
                <button
                  key={item.title}
                  role="tab"
                  aria-selected={active === i}
                  aria-label={`Show image: ${item.title}`}
                  onClick={() => setActive(i)}
                  className={cn(
                    "group relative aspect-square cursor-pointer overflow-hidden rounded-2xl outline-offset-2 transition-all duration-400",
                    active === i
                      ? "ring-2 ring-forest ring-offset-2 ring-offset-cream"
                      : "opacity-65 hover:opacity-100"
                  )}
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 20vw, 120px"
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {active === i && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-forest/10"
                    />
                  )}
                </button>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= OVERVIEW & DESCRIPTION ================= */}
      <section aria-label={`About the ${product.name}`} className="bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-4">
            <SectionHeading
              align="left"
              eyebrow="In Depth"
              title={
                <>
                  Understanding the{" "}
                  <span className="italic text-moss">{product.name.replace(" Date Palm", "")}</span>.
                </>
              }
              className="lg:sticky lg:top-32"
            />
          </div>
          <div className="lg:col-span-8">
            {product.overview.map((para, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p className={cn("leading-[1.85] text-ink/80", i > 0 && "mt-6")}>
                  {para}
                </p>
              </Reveal>
            ))}

            <Reveal delay={0.2} className="mt-10">
              <div className="grid gap-4 sm:grid-cols-2">
                {product.quickInfo.map((info) => (
                  <div
                    key={info.label}
                    className="rounded-2xl border border-forest/10 bg-mist/50 p-5 transition-colors duration-300 hover:bg-mist"
                  >
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-moss">
                      {info.label}
                    </p>
                    <p className="mt-1.5 font-serif text-lg font-medium text-forest">
                      {info.value}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= KEY FEATURES ================= */}
      <section
        aria-label="Key features"
        className="bg-mist/60 bg-[radial-gradient(ellipse_at_bottom,rgba(112,169,130,0.12),transparent_60%)]"
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Key Features"
            title={
              <>
                Engineered by nature,{" "}
                <span className="italic text-moss">perfected by care</span>.
              </>
            }
          />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature, i) => {
              const Icon = featureIcons[feature.key];
              return (
                <Reveal key={feature.title} delay={i * 0.07} className="h-full">
                  <article className="group h-full rounded-[1.5rem] border border-forest/8 bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_50px_-16px_rgba(18,61,42,0.25)]">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-moss transition-all duration-500 group-hover:bg-forest group-hover:text-cream">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-serif text-[1.3rem] font-semibold text-forest">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-[0.92rem] leading-relaxed text-muted-foreground">
                      {feature.text}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= APPEARANCE & CHARACTERISTICS ================= */}
      <section aria-label="Appearance and characteristics" className="bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 py-20 md:px-8 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Appearance & Characteristics"
              title={
                <>
                  Form that reads like{" "}
                  <span className="italic text-moss">sculpture</span>.
                </>
              }
              description={`The defining traits our specialists look for in every ${product.name.replace(" Date Palm", "")} specimen offered to clients.`}
            />
            <Reveal delay={0.2} className="mt-8">
              <div className="flex items-start gap-3 rounded-2xl border border-dashed border-date-gold/60 bg-sand/10 p-5">
                <BadgeInfo className="mt-0.5 h-5 w-5 shrink-0 text-date-gold" aria-hidden="true" />
                <p className="text-[0.88rem] leading-relaxed text-ink/75">
                  Fields marked{" "}
                  <span className="mx-1 rounded-md border border-dashed border-date-gold/70 bg-white px-2 py-0.5 text-[0.68rem] font-semibold uppercase tracking-wider text-date-gold">
                    Confirm
                  </span>
                  are placeholders — exact measurements, age and certification
                  are shared once you enquire about a specific palm.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.15}>
              <dl className="divide-y divide-forest/8 overflow-hidden rounded-[1.5rem] border border-forest/10">
                {product.appearance.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-6 bg-white px-6 py-5 transition-colors duration-300 hover:bg-mist/40 sm:px-8"
                  >
                    <dt className="text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                      {row.label}
                    </dt>
                    <dd className="text-right font-serif text-[1.1rem] font-medium text-forest">
                      {row.value}
                      {row.placeholder && (
                        <span className="ml-2.5 inline-block rounded-md border border-dashed border-date-gold/70 bg-sand/15 px-2 py-0.5 align-middle text-[0.6rem] font-sans font-bold uppercase tracking-wider text-date-gold">
                          Confirm
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= SUITABLE APPLICATIONS ================= */}
      <section
        aria-label="Suitable applications"
        className="relative overflow-hidden bg-forest"
      >
        <div
          aria-hidden="true"
          className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-sage/15 blur-[120px]"
        />
        <div className="relative mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-28">
          <SectionHeading
            dark
            eyebrow="Suitable Applications"
            title={
              <>
                Where the {product.name.replace(" Date Palm", " Palm")}{" "}
                <span className="italic text-sand">belongs</span>.
              </>
            }
            description="From intimate courtyards to grand boulevards, the date palm defines the landscape language of Dubai."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {product.applications.map((app, i) => (
              <Reveal key={app.title} delay={i * 0.1} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-[1.75rem] border border-white/12 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-white/25 hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
                  <div className="relative h-56 overflow-hidden">
                    <Image
                      src={app.image.src}
                      alt={app.image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-forest/80 to-transparent"
                    />
                  </div>
                  <div className="p-7">
                    <h3 className="font-serif text-[1.35rem] font-semibold text-cream">
                      {app.title}
                    </h3>
                    <p className="mt-2.5 text-[0.92rem] leading-relaxed text-cream/65">
                      {app.text}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CARE & MAINTENANCE ================= */}
      <section aria-label="Care and maintenance" className="bg-cream">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-28">
          <SectionHeading
            eyebrow="Care & Maintenance"
            title={
              <>
                Simple rituals,{" "}
                <span className="italic text-moss">decades of reward</span>.
              </>
            }
            description="General guidance for a thriving palm — a tailored care plan is provided with every purchase."
          />

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CARE_STEPS.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.09} className="h-full">
                <article className="group relative h-full overflow-hidden rounded-[1.5rem] border border-forest/10 bg-white p-7 transition-all duration-500 hover:-translate-y-1.5 hover:border-date-gold/40 hover:shadow-[0_24px_50px_-16px_rgba(18,61,42,0.22)]">
                  <span className="font-serif text-[2.6rem] font-semibold leading-none text-mist transition-colors duration-500 group-hover:text-sand">
                    {step.step}
                  </span>
                  <h3 className="mt-4 font-serif text-[1.3rem] font-semibold text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[0.92rem] leading-relaxed text-muted-foreground">
                    {step.text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3} className="mt-8">
            <p className="mx-auto flex max-w-2xl items-start justify-center gap-2.5 text-center text-[0.85rem] leading-relaxed text-muted-foreground">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-moss" aria-hidden="true" />
              {product.careNote}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= RELATED VARIETIES ================= */}
      <section
        aria-label="Other date palm varieties"
        className="border-t border-forest/8 bg-white"
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-24">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Continue Exploring"
              title={
                <>
                  The rest of the{" "}
                  <span className="italic text-moss">collection</span>.
                </>
              }
            />
            <Reveal delay={0.15}>
              <LuxuryButton
                variant="outline"
                onClick={() => onNavigate("products")}
                icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
              >
                All Six Varieties
              </LuxuryButton>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((item, i) => (
              <Reveal key={item.slug} delay={i * 0.09} className="h-full">
                <button
                  onClick={() => onNavigate("product-detail", item.slug)}
                  aria-label={`View details: ${item.name}`}
                  className="group block h-full w-full cursor-pointer overflow-hidden rounded-[1.5rem] border border-forest/10 bg-white text-left transition-all duration-500 hover:-translate-y-1.5 hover:border-forest/25 hover:shadow-[0_26px_50px_-18px_rgba(18,61,42,0.3)]"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={item.card.src}
                      alt={item.card.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-forest/35 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-moss">
                      {item.epithet}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[1.35rem] font-semibold text-forest">
                      {item.name}
                    </h3>
                    <p className="mt-2 line-clamp-2 text-[0.9rem] leading-relaxed text-muted-foreground">
                      {item.short}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[0.8rem] font-semibold text-forest transition-colors duration-300 group-hover:text-moss">
                      View Details
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PRODUCT INQUIRY CTA ================= */}
      <section
        aria-label="Product inquiry"
        className="relative overflow-hidden bg-forest-deep"
      >
        <div className="absolute inset-0">
          <Image
            src={IMAGES.datesRed.src}
            alt={IMAGES.datesRed.alt}
            fill
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-forest-deep/85" />
          <div className="absolute inset-0 bg-gradient-to-b from-forest-deep/70 via-transparent to-forest-deep/80" />
          <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" aria-hidden="true" />
        </div>

        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-28 text-center md:py-36">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-sand">
              <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
              Product Inquiry
              <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.12] text-white text-balance sm:text-5xl">
              Interested in Bringing This Date Palm{" "}
              <span className="italic text-sand">to Your Space?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              Share a few details about your project and our palm specialists
              will respond with availability, specimens and a tailored proposal.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-10">
            <LuxuryButton
              size="lg"
              variant="white"
              onClick={() => onNavigate("contact")}
              icon={<Phone className="h-4 w-4" aria-hidden="true" />}
              iconSide="left"
            >
              Enquire Now
            </LuxuryButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
