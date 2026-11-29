"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Images, Phone, Leaf, Sprout } from "lucide-react";
import { IMAGES } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { fadeUp, heroStagger } from "@/lib/motion";
import { LuxuryButton } from "./luxury-button";
import { Reveal, SectionHeading } from "./reveal";
import { cn } from "@/lib/utils";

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
            Six varieties.{" "}
            <span className="italic text-sand">One standard.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75"
          >
            From the regal Medjool to the noble Ajwa — every palm we offer is
            nursery-cultivated in the UAE and selected by hand. Explore the
            collection and find the character your space is waiting for.
          </motion.p>
        </motion.div>
      </section>

      {/* ================= INTRO STRIP ================= */}
      <section aria-label="Collection introduction" className="border-b border-forest/8 bg-white">
        <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-12 md:grid-cols-3 md:px-8">
          {[
            {
              icon: Leaf,
              title: "Six Distinct Characters",
              text: "Each variety carries its own trunk, crown and fruit — matched to your landscape, not forced into it.",
            },
            {
              icon: Sprout,
              title: "Nursery Cultivated",
              text: "Every specimen is grown on under UAE sun and inspected row by row before it carries our name.",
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

      {/* ================= PRODUCT GRID ================= */}
      <section aria-label="The six date palm varieties" className="bg-cream">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-28">
          <SectionHeading
            eyebrow="The Collection"
            title={
              <>
                Choose your{" "}
                <span className="italic text-moss">character</span>.
              </>
            }
            description="Six celebrated date palm varieties — each with its own detail page, photography and specifications."
          />

          <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product, i) => (
              <Reveal key={product.slug} delay={(i % 3) * 0.09} className="h-full">
                <a
                  href={`#/products/${product.slug}`}
                  aria-label={`View details: ${product.name}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white transition-all duration-500 hover:-translate-y-2 hover:border-forest/25 hover:shadow-[0_30px_60px_-18px_rgba(18,61,42,0.35)]"
                >
                  {/* Watermark number */}
                  <span
                    aria-hidden="true"
                    className="absolute right-6 top-5 z-10 font-serif text-4xl font-semibold text-white/50 drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] transition-colors duration-500 group-hover:text-white/80"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Image */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={product.card.src}
                      alt={product.card.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-[1.08]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-forest/45 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-6">
                      <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-sand">
                        {product.epithet}
                      </p>
                      <p className="mt-1.5 font-serif text-[0.95rem] italic text-white/75">
                        {product.latin}
                      </p>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-[1.55rem] font-semibold text-forest transition-colors duration-300 group-hover:text-moss">
                      {product.name}
                    </h3>
                    <p className="mt-2.5 flex-1 text-[0.92rem] leading-relaxed text-muted-foreground">
                      {product.short}
                    </p>
                    <div className="mt-6 flex items-center justify-between border-t border-forest/10 pt-5">
                      <span className="inline-flex items-center gap-1.5 text-[0.85rem] font-semibold tracking-wide text-forest">
                        View Details
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                          aria-hidden="true"
                        />
                      </span>
                      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-moss/70">
                        {product.quickFacts[3].value.split(",")[0]}
                      </span>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Placeholder note */}
          <Reveal delay={0.2} className="mt-12">
            <p
              className={cn(
                "mx-auto flex max-w-2xl items-start justify-center gap-2.5 text-center text-[0.85rem] leading-relaxed text-muted-foreground"
              )}
            >
              <span
                className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-date-gold"
                aria-hidden="true"
              />
              Demonstration catalogue — fruit and habit descriptions are
              general variety knowledge; specimen-specific details are shared
              at enquiry.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section
        aria-label="Find your variety"
        className="relative overflow-hidden bg-forest"
      >
        <div
          aria-hidden="true"
          className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-sage/15 blur-[120px]"
        />
        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-24 text-center md:py-28">
          <Reveal>
            <h2 className="font-serif text-4xl font-medium leading-[1.12] text-cream text-balance sm:text-5xl">
              Not sure which variety{" "}
              <span className="italic text-sand">suits your space?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream/70">
              Our specialists will walk you through the collection — by phone,
              by email, or in person among the nursery rows.
            </p>
          </Reveal>
          <Reveal delay={0.22} className="mt-9 flex flex-wrap justify-center gap-4">
            <LuxuryButton
              size="lg"
              variant="white"
              onClick={() => {
                window.location.hash = "#/contact";
              }}
              icon={<Phone className="h-4 w-4" aria-hidden="true" />}
              iconSide="left"
            >
              Talk to a Specialist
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
              Visit the Gallery
            </LuxuryButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
