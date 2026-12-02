"use client";

import { useEffect, useState, type ComponentType } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Bug,
  Building2,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Flower2,
  Hammer,
  House,
  Landmark,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Scissors,
  Shovel,
  Sprout,
  Trees,
  Truck,
  Leaf,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { fadeUp, heroStagger } from "@/lib/motion";
import type { DetailIcon, ProductDetail, ProductDetailSection } from "@/lib/product-details";
import { LuxuryButton } from "./luxury-button";
import { Reveal, SectionHeading } from "./reveal";
import { cn } from "@/lib/utils";

const ICONS: Record<DetailIcon, ComponentType<{ className?: string }>> = {
  house: House,
  building: Building2,
  landmark: Landmark,
  flower: Flower2,
  trees: Trees,
  mapPin: MapPin,
  leaf: Leaf,
  truck: Truck,
  hammer: Hammer,
  droplets: Droplets,
  shovel: Shovel,
  scissors: Scissors,
  bug: Bug,
  sprout: Sprout,
};

/* Splits a section title so the accent phrase renders in italics. */
function Title({
  title,
  accent,
  accentClassName = "italic text-moss",
}: {
  title: string;
  accent: string;
  accentClassName?: string;
}) {
  if (!accent) return <>{title}</>;
  const i = title.indexOf(accent);
  if (i === -1) return <>{title}</>;
  return (
    <>
      {title.slice(0, i)}
      <span className={accentClassName}>{accent}</span>
      {title.slice(i + accent.length)}
    </>
  );
}

function whatsappHref(text: string) {
  return `${SITE.phoneHref}?text=${encodeURIComponent(text)}`;
}

const BUY_BOX_TIPS = [
  "Free project consultation across the UAE",
  "Trunk height customisation available",
  "Delivery & professional planting by our team",
];

/* ============ BUY BOX — gallery + specs + price + WhatsApp CTA ============ */

function BuyBox({ detail }: { detail: ProductDetail }) {
  const gallery = detail.buyBox.gallery;
  const [imageIndex, setImageIndex] = useState(0);
  const [qty, setQty] = useState(1);
  const [tip, setTip] = useState(0);
  const [size, setSize] = useState(0);

  const pricingSection = detail.sections.find((s) => s.kind === "pricing");
  const rows = pricingSection?.kind === "pricing" ? pricingSection.rows : [];
  const sizeActive = rows.length > 0 ? Math.min(size, rows.length - 1) : 0;
  const selectedRow = rows[sizeActive];

  useEffect(() => {
    const id = setInterval(
      () => setTip((t) => (t + 1) % BUY_BOX_TIPS.length),
      3800
    );
    return () => clearInterval(id);
  }, []);

  const active = Math.min(imageIndex, gallery.length - 1);
  const image = gallery[active];
  const hasMany = gallery.length > 1;
  const go = (dir: -1 | 1) =>
    setImageIndex((i) => (i + dir + gallery.length) % gallery.length);

  const heightNote = selectedRow
    ? ` Trunk height: ${selectedRow.height} (price ${selectedRow.price}).`
    : "";
  const waHref = whatsappHref(
    `Hello The Palm Trees, I would like a quotation for ${detail.name}.${heightNote} Quantity: ${qty}. My project location and required trunk height are:`
  );

  return (
    <section aria-label="Product overview" className="border-b border-forest/10 bg-white">
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-14 md:px-8 lg:grid-cols-12 lg:gap-14 lg:py-16">
        {/* ---------- Gallery ---------- */}
        <div className="flex flex-col lg:col-span-7">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[1.75rem] border border-forest/10 bg-cream lg:aspect-auto lg:min-h-[30rem] lg:flex-1">
            <Image
              key={image.src}
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover lg:object-contain"
            />
            {hasMany && (
              <>
                <button
                  type="button"
                  aria-label="Previous image"
                  onClick={() => go(-1)}
                  className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-forest shadow-[0_8px_24px_-10px_rgba(18,61,42,0.4)] transition-all duration-300 hover:scale-105 hover:bg-white"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  aria-label="Next image"
                  onClick={() => go(1)}
                  className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/90 text-forest shadow-[0_8px_24px_-10px_rgba(18,61,42,0.4)] transition-all duration-300 hover:scale-105 hover:bg-white"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          {hasMany && (
            <div className="mt-4 flex gap-3">
              {gallery.map((item, i) => (
                <button
                  key={item.src}
                  type="button"
                  aria-label={`Show image ${i + 1}`}
                  onClick={() => setImageIndex(i)}
                  className={cn(
                    "relative h-20 w-20 overflow-hidden rounded-xl border-2 transition-all duration-300",
                    i === active
                      ? "border-forest shadow-[0_8px_20px_-12px_rgba(18,61,42,0.5)]"
                      : "border-forest/15 opacity-75 hover:opacity-100"
                  )}
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="5rem"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* ---------- Info ---------- */}
        <div className="flex flex-col lg:col-span-5">
          <span className="inline-flex w-fit items-center rounded-full bg-mist px-4 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-moss">
            {detail.buyBox.badge}
          </span>

          <h2 className="mt-5 font-serif text-3xl font-semibold leading-tight text-forest sm:text-4xl">
            {detail.name}
          </h2>

          <p className="mt-4 text-[0.95rem] leading-relaxed text-muted-foreground">
            {detail.hero.description}
          </p>

          <div className="mt-7 border-t border-forest/10 pt-7" />

          {/* Trunk-height price filter */}
          {rows.length > 0 ? (
            <div className="mt-6">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-moss">
                Select Trunk Height
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                {rows.map((r, i) => (
                  <button
                    key={r.height}
                    type="button"
                    onClick={() => setSize(i)}
                    aria-pressed={i === sizeActive}
                    className={cn(
                      "rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200",
                      i === sizeActive
                        ? "border-forest bg-forest text-cream"
                        : "border-forest/20 bg-white text-forest hover:border-forest/50 hover:bg-mist/50"
                    )}
                  >
                    {r.height}
                  </button>
                ))}
              </div>
              <p className="mt-5 font-serif text-3xl font-semibold text-forest sm:text-4xl">
                {selectedRow.price}
              </p>
            </div>
          ) : (
            <p className="mt-6 font-serif text-3xl font-semibold text-forest sm:text-4xl">
              {detail.buyBox.price}
            </p>
          )}
          {/* Quantity + WhatsApp CTA */}
          <div className="mt-6 flex flex-wrap items-stretch gap-3">
            <div className="flex items-center rounded-full border border-forest/15 bg-white">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="flex h-12 w-11 cursor-pointer items-center justify-center rounded-l-full text-forest transition-colors hover:bg-mist"
              >
                <Minus className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="w-10 text-center text-sm font-semibold text-forest">
                {qty}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQty((q) => q + 1)}
                className="flex h-12 w-11 cursor-pointer items-center justify-center rounded-r-full text-forest transition-colors hover:bg-mist"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <LuxuryButton
              size="lg"
              className="flex-1"
              icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
              iconSide="left"
              onClick={() =>
                window.open(waHref, "_blank", "noopener,noreferrer")
              }
            >
              Request on WhatsApp
            </LuxuryButton>
          </div>

          {/* Rotating info strip */}
          <div className="mt-7 rounded-2xl bg-forest-deep px-6 py-5 text-center">
            <p
              key={tip}
              className="text-sm leading-relaxed text-white/80 transition-opacity duration-500"
            >
              {BUY_BOX_TIPS[tip]}
            </p>
            <div className="mt-4 flex justify-center gap-2" aria-hidden="true">
              {BUY_BOX_TIPS.map((_, i) => (
                <span
                  key={i}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-400",
                    i === tip ? "w-6 bg-sand" : "w-1.5 bg-white/30"
                  )}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface PageProductDetailProps {
  detail: ProductDetail;
}

export function PageProductDetail({ detail }: PageProductDetailProps) {
  return (
    <>
      {/* ================= HERO BAND ================= */}
      <section
        aria-label={`${detail.name} hero`}
        className="relative flex min-h-[40vh] items-end overflow-hidden bg-forest-deep"
      >
        <div className="absolute inset-0">
          <Image
            src={detail.hero.image.src}
            alt={detail.hero.image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_55%]"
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
          className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-10 pt-28 md:px-8"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-sand"
          >
            <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
            {detail.hero.eyebrow}
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="mt-4 max-w-3xl font-serif text-4xl font-medium leading-[1.05] text-white text-balance sm:text-5xl lg:text-6xl"
          >
            {detail.hero.headline}{" "}
            <span className="italic text-sand">{detail.hero.accent}</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            {detail.hero.description}
          </motion.p>
        </motion.div>
      </section>

      {/* ================= BUY BOX ================= */}
      <BuyBox detail={detail} />

      {/* ================= SECTIONS ================= */}
      {detail.sections.map((section, i) => (
        <SectionBlock
          key={`${detail.slug}-${i}`}
          section={section}
          index={i}
          productName={detail.name}
        />
      ))}
    </>
  );
}

function SectionBlock({
  section,
  index,
  productName,
}: {
  section: ProductDetailSection;
  index: number;
  productName: string;
}) {
  const [selectedHeight, setSelectedHeight] = useState(0);
  const bg = index % 2 === 0 ? "bg-white" : "bg-cream";
  const wrap = "mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-24";
  const narrow = "mx-auto w-full max-w-3xl px-6 md:px-8";

  if (section.kind === "closing") {
    return (
      <section aria-label="Closing note" className={cn("py-16", bg)}>
        <Reveal>
          <p
            className={cn(
              "text-center text-[0.95rem] leading-relaxed text-muted-foreground",
              narrow
            )}
          >
            {section.text}
          </p>
        </Reveal>
      </section>
    );
  }

  if (section.kind === "pricing") {
    const selected = Math.min(selectedHeight, section.rows.length - 1);
    const row = section.rows[selected] ?? section.rows[0];
    const whatsappPriceHref = whatsappHref(
      `Hello The Palm Trees, I would like a quotation for ${productName}. Trunk height: ${row.height} (price ${row.price}). My quantity and project location are:`
    );
    const gridStyle = {
      gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    };

    return (
      <section aria-label={section.eyebrow} className={bg}>
        <div className={cn(narrow, "py-20 lg:py-24")}>
          <SectionHeading
            eyebrow={section.eyebrow}
            title={<Title title={section.title} accent={section.accent} />}
            description={section.description}
          />

          {/* Interactive height filter */}
          <Reveal delay={0.1}>
            <div className="mt-12 rounded-[1.75rem] border border-forest/10 bg-white p-7 md:p-9">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-moss">
                Select Trunk Height
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5">
                {section.rows.map((r, i) => (
                  <button
                    key={r.height}
                    type="button"
                    onClick={() => setSelectedHeight(i)}
                    aria-pressed={i === selected}
                    className={cn(
                      "rounded-full border px-4.5 py-2.5 text-sm font-semibold transition-all duration-200",
                      i === selected
                        ? "border-forest bg-forest text-cream shadow-[0_10px_24px_-12px_rgba(18,61,42,0.6)]"
                        : "border-forest/20 bg-white text-forest hover:border-forest/50 hover:bg-mist/50"
                    )}
                  >
                    {r.height}
                  </button>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-end justify-between gap-5 border-t border-forest/10 pt-6">
                <div>
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-moss/80">
                    {row.height} trunk height
                  </p>
                  <p className="mt-2 font-serif text-4xl font-semibold text-forest sm:text-5xl">
                    {row.price}
                  </p>
                </div>
                <LuxuryButton
                  variant="outline"
                  icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
                  iconSide="left"
                  onClick={() =>
                    window.open(whatsappPriceHref, "_blank", "noopener,noreferrer")
                  }
                >
                  Request {row.height} on WhatsApp
                </LuxuryButton>
              </div>
            </div>
          </Reveal>

          {/* Full price table */}
          <Reveal delay={0.16}>
            <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white">
              <div
                style={gridStyle}
                className="grid gap-x-6 border-b border-forest/10 bg-mist/50 px-6 py-4 sm:px-8"
              >
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-forest">
                  Trunk Height
                </p>
                <p className="text-right text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-forest">
                  Price
                </p>
              </div>
              <div className="divide-y divide-forest/8 px-6 sm:px-8">
                {section.rows.map((r, i) => (
                  <button
                    key={r.height}
                    type="button"
                    onClick={() => setSelectedHeight(i)}
                    aria-pressed={i === selected}
                    style={gridStyle}
                    className={cn(
                      "grid w-full gap-x-6 py-3.5 text-left transition-colors duration-150",
                      i === selected ? "bg-mist/40" : "hover:bg-mist/25"
                    )}
                  >
                    <span className="text-[0.95rem] leading-snug text-forest">
                      {r.height}
                    </span>
                    <span
                      className={cn(
                        "text-right text-[0.95rem] leading-snug",
                        i === selected
                          ? "font-semibold text-forest"
                          : "text-forest/90"
                      )}
                    >
                      {r.price}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  if (section.kind === "quote") {
    return (
      <section
        aria-label="Request a WhatsApp quotation"
        className="relative overflow-hidden bg-forest-deep"
      >
        <div
          className="grain absolute inset-0 opacity-[0.07] mix-blend-overlay"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-16 text-center md:py-20">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-sand">
              <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
              Exact Pricing
              <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
            </span>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="mt-6 font-serif text-4xl font-medium leading-[1.12] text-white text-balance sm:text-5xl">
              <Title
                title={section.title}
                accent={section.accent}
                accentClassName="italic text-sand"
              />
            </h2>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/75">
              {section.text}
            </p>
          </Reveal>
          <Reveal delay={0.3} className="mt-8">
            <LuxuryButton
              variant="white"
              size="lg"
              icon={<MessageCircle className="h-4 w-4" aria-hidden="true" />}
              iconSide="left"
              onClick={() =>
                window.open(
                  whatsappHref(section.whatsappText),
                  "_blank",
                  "noopener,noreferrer"
                )
              }
            >
              Request on WhatsApp
            </LuxuryButton>
          </Reveal>
        </div>
      </section>
    );
  }

  if (section.kind === "prose") {
    return (
      <section aria-label={section.eyebrow} className={bg}>
        <div className={cn(narrow, "py-20 lg:py-24")}>
          <SectionHeading
            eyebrow={section.eyebrow}
            title={<Title title={section.title} accent={section.accent} />}
            description={section.description}
          />
          {section.paragraphs && (
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-4 text-[0.98rem] leading-relaxed text-muted-foreground">
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </Reveal>
          )}
          {section.callout && (
            <Reveal delay={0.16}>
              <div className="mt-8 rounded-[1.75rem] border border-date-gold/50 bg-sand/20 p-7 text-left md:p-8">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-forest">
                  {section.callout.label}
                </p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink/80">
                  {section.callout.text}
                </p>
              </div>
            </Reveal>
          )}
        </div>
      </section>
    );
  }

  if (section.kind === "image") {
    const images = [
      { src: section.src, alt: section.alt },
      ...(section.images ?? []),
    ];
    const multiple = images.length > 1;

    return (
      <section aria-label={section.alt} className={bg}>
        <div className="mx-auto w-full max-w-5xl px-6 py-16 md:px-8 lg:py-20">
          <Reveal>
            {multiple ? (
              <div>
                <div className="grid grid-cols-3 gap-3">
                  {images.map((item) => (
                    <div
                      key={item.src}
                      className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-forest/10 bg-cream"
                    >
                      <Image
                        src={item.src}
                        alt={item.alt}
                        fill
                        sizes="(min-width: 768px) 24rem, 33vw"
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
                {section.caption && (
                  <p className="mt-4 text-center text-[0.8rem] font-medium tracking-wide text-muted-foreground">
                    {section.caption}
                  </p>
                )}
              </div>
            ) : (
              <figure className="mx-auto max-w-[22rem] overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white p-3">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1.35rem]">
                  <Image
                    src={section.src}
                    alt={section.alt}
                    fill
                    sizes="(min-width: 1024px) 48rem, 100vw"
                    className="object-cover"
                  />
                </div>
                {section.caption && (
                  <figcaption className="px-4 pb-2 pt-4 text-center text-[0.8rem] font-medium tracking-wide text-muted-foreground">
                    {section.caption}
                  </figcaption>
                )}
              </figure>
            )}
          </Reveal>
        </div>
      </section>
    );
  }

  if (section.kind === "pairs") {
    return (
      <section aria-label={section.eyebrow} className={bg}>
        <div className={cn(narrow, "py-20 lg:py-24")}>
          <SectionHeading
            eyebrow={section.eyebrow}
            title={<Title title={section.title} accent={section.accent} />}
            description={section.description}
          />
          <Reveal delay={0.1}>
            <div className="mt-12 rounded-[1.75rem] border border-forest/10 bg-white p-7 md:p-9">
              <dl className="divide-y divide-forest/10">
                {section.items.map((item) => (
                  <div
                    key={item.label}
                    className="grid gap-1 py-3.5 sm:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] sm:gap-6"
                  >
                    <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-moss/80 sm:pt-1">
                      {item.label}
                    </dt>
                    <dd className="text-[0.95rem] leading-relaxed text-forest">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  if (section.kind === "cards") {
    return (
      <section aria-label={section.eyebrow} className={bg}>
        <div className={wrap}>
          <SectionHeading
            eyebrow={section.eyebrow}
            title={<Title title={section.title} accent={section.accent} />}
            description={section.description}
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {section.items.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 0.08} className="h-full">
                <div
                  className={cn(
                    "group h-full rounded-[1.75rem] border border-forest/10 p-7 transition-all duration-400 hover:-translate-y-1 hover:border-forest/25 hover:shadow-[0_22px_48px_-20px_rgba(18,61,42,0.3)]",
                    bg === "bg-white" ? "bg-cream/60" : "bg-white"
                  )}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-moss transition-colors duration-300 group-hover:bg-forest group-hover:text-cream">
                    {(() => {
                      const Icon = ICONS[item.icon];
                      return <Icon className="h-5 w-5" aria-hidden="true" />;
                    })()}
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-semibold text-forest">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-[0.92rem] leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (section.kind === "checklist") {
    return (
      <section aria-label={section.eyebrow} className={bg}>
        <div className={cn(narrow, "py-20 lg:py-24")}>
          <SectionHeading
            eyebrow={section.eyebrow}
            title={<Title title={section.title} accent={section.accent} />}
            description={section.description}
          />
          {section.paragraphs && (
            <Reveal delay={0.1}>
              <div className="mt-8 space-y-4 text-[0.98rem] leading-relaxed text-muted-foreground">
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)}>{p}</p>
                ))}
              </div>
            </Reveal>
          )}
          <Reveal delay={0.16}>
            <div
              className={cn(
                "mt-10 rounded-[1.75rem] border border-forest/10 p-7 md:p-9",
                bg === "bg-white" ? "bg-cream/60" : "bg-white"
              )}
            >
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-moss">
                Plan the Work Before Delivery
              </p>
              <ul className="mt-5 space-y-4">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-cream">
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                    </span>
                    <span className="text-[0.97rem] leading-relaxed text-forest">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          {section.actions && (
            <Reveal delay={0.22} className="mt-8 flex flex-wrap justify-center gap-4">
              {section.actions.map((action) => (
                <LuxuryButton
                  key={action.label}
                  variant="outline"
                  onClick={() => {
                    window.location.hash = action.href;
                  }}
                  icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  {action.label}
                </LuxuryButton>
              ))}
            </Reveal>
          )}
        </div>
      </section>
    );
  }

  /* table */
  const emphasis = section.emphasis ?? "last";
  const lastIndex = section.columns.length - 1;
  const isLast = (i: number) => emphasis === "last" && i === lastIndex;
  const gridStyle = {
    gridTemplateColumns: `repeat(${section.columns.length}, minmax(0, 1fr))`,
  };
  const tableWrap =
    section.columns.length > 2
      ? "mx-auto w-full max-w-5xl px-6 md:px-8"
      : narrow;

  return (
    <section aria-label={section.eyebrow} className={bg}>
      <div className={cn(tableWrap, "py-20 lg:py-24")}>
        <SectionHeading
          eyebrow={section.eyebrow}
          title={<Title title={section.title} accent={section.accent} />}
          description={section.description}
        />
        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden rounded-[1.75rem] border border-forest/10 bg-white">
            <div
              style={gridStyle}
              className="grid gap-x-4 border-b border-forest/10 bg-mist/50 px-6 py-4 sm:gap-x-6 sm:px-8"
            >
              {section.columns.map((col, i) => (
                <p
                  key={col}
                  className={cn(
                    "text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-forest",
                    isLast(i) && "text-right"
                  )}
                >
                  {col}
                </p>
              ))}
            </div>
            <div className="divide-y divide-forest/8 px-6 sm:px-8">
              {section.rows.map((row) => (
                <div
                  key={row.join("|")}
                  style={gridStyle}
                  className="grid gap-x-4 py-3.5 sm:gap-x-6"
                >
                  {row.map((cell, i) => (
                    <p
                      key={`${cell}-${i}`}
                      className={cn(
                        "text-[0.95rem] leading-snug text-forest",
                        isLast(i) && "text-right font-semibold"
                      )}
                    >
                      {cell}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        {section.footnote && (
          <Reveal delay={0.16}>
            <p className="mt-6 text-[0.85rem] leading-relaxed text-muted-foreground">
              {section.footnote}
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}
