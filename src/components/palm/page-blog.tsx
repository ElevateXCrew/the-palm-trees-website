"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import { ArrowRight, Phone } from "lucide-react";
import { POSTS } from "@/lib/blog";
import { EASE, fadeUp, heroStagger } from "@/lib/motion";
import { Reveal, SectionHeading } from "./reveal";
import { cn } from "@/lib/utils";

export function PageBlog() {
  const reduce = useReducedMotion();

  const featured = POSTS.find((p) => p.featured) ?? POSTS[0];
  const remaining = POSTS.filter((p) => p.slug !== featured.slug);

  /* Reduced-motion visitors get a pure fade instead of rise + fade. */
  const heroChild: Variants = reduce
    ? {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.7, ease: EASE } },
      }
    : fadeUp;

  /* LuxuryButton renders a <button>, so anchor CTAs replicate its classes. */
  const ctaBase =
    "btn-shine group inline-flex h-[3.25rem] items-center gap-2.5 rounded-full px-9 text-[0.95rem] font-semibold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream";

  return (
    <>
      {/* ================= HERO BAND ================= */}
      <section
        aria-label="Journal hero"
        className="relative flex min-h-[56vh] items-end overflow-hidden bg-forest-deep"
      >
        <div className="absolute inset-0">
          <Image
            src="/images/blog-garden-transform.webp"
            alt="Luxury garden pathway lined with tall date palms"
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
          className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-36 md:px-8"
        >
          <motion.span
            variants={heroChild}
            className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-sand"
          >
            <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
            The Journal
          </motion.span>
          <motion.h1
            variants={heroChild}
            className="mt-5 max-w-3xl font-serif text-5xl font-medium leading-[1.05] text-white text-balance sm:text-6xl lg:text-7xl"
          >
            Stories from{" "}
            <span className="italic text-sand">the grove</span>.
          </motion.h1>
          <motion.p
            variants={heroChild}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75"
          >
            Field notes, care guides and design essays from The Palm Trees
            nursery rows — written for the gardeners, architects and
            date-lovers of Dubai.
          </motion.p>
        </motion.div>
      </section>

      {/* ================= FEATURED STORY ================= */}
      <section aria-label="Featured story" className="bg-white">
        <div className="mx-auto w-full max-w-7xl px-6 py-16 md:px-8 lg:py-24">
          <Reveal>
            <span className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-moss">
              <span className="h-px w-9 bg-date-gold" aria-hidden="true" />
              Featured Story
            </span>
          </Reveal>

          <Reveal delay={0.08} className="mt-7">
            <a
              href={`#/blog/${featured.slug}`}
              aria-label={`Read the featured story: ${featured.title}`}
              className="group grid overflow-hidden rounded-[2rem] border border-forest/10 bg-white transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_60px_-20px_rgba(18,61,42,0.3)] lg:grid-cols-2"
            >
              <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto lg:min-h-[28rem]">
                <Image
                  src={featured.image.src}
                  alt={featured.image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
              </div>
              <article className="flex flex-col justify-center p-8 sm:p-10 lg:p-12">
                <span className="inline-flex w-fit rounded-full bg-mist px-4 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-moss">
                  {featured.category}
                </span>
                <p className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  {featured.date} · {featured.readTime}
                </p>
                <h2 className="mt-4 font-serif text-3xl font-semibold leading-[1.15] text-forest text-balance transition-colors duration-300 group-hover:text-moss sm:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-muted-foreground">
                  {featured.excerpt}
                </p>
                <span className="mt-7 inline-flex items-center gap-2 text-[0.92rem] font-semibold text-forest">
                  Read the Story
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5"
                    aria-hidden="true"
                  />
                </span>
              </article>
            </a>
          </Reveal>
        </div>
      </section>

      {/* ================= ALL STORIES ================= */}
      <section aria-label="All journal stories" className="bg-cream">
        <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-28">
          <SectionHeading
            eyebrow="All Stories"
            title={
              <>
                Notes, guides &{" "}
                <span className="italic text-moss">field wisdom</span>.
              </>
            }
            description="Essays on date palm varieties, seasonal care and landscape design — and the quiet natural beauty that makes the palm the soul of the Gulf garden."
          />

          <div className="mt-16 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {remaining.map((post, i) => (
              <Reveal key={post.slug} delay={(i % 3) * 0.09} className="h-full">
                <a
                  href={`#/blog/${post.slug}`}
                  aria-label={`Read the story: ${post.title}`}
                  className="group relative flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-forest/10 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_50px_-18px_rgba(18,61,42,0.3)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-forest/45 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
                    />
                  </div>
                  <article className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-moss">
                        {post.category}
                      </span>
                      <span className="shrink-0 text-[0.7rem] font-medium text-muted-foreground">
                        {post.date}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-serif text-[1.35rem] font-semibold leading-snug text-forest transition-colors duration-300 group-hover:text-moss">
                      {post.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 flex-1 text-[0.92rem] leading-relaxed text-muted-foreground">
                      {post.excerpt}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[0.85rem] font-semibold text-forest transition-colors duration-300 group-hover:text-moss">
                      Read More
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5"
                        aria-hidden="true"
                      />
                    </span>
                  </article>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section
        aria-label="Visit the nursery"
        className="relative overflow-hidden bg-forest"
      >
        <div
          aria-hidden="true"
          className="absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-sage/15 blur-[120px]"
        />
        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-24 text-center md:py-28">
          <Reveal>
            <h2 className="font-serif text-4xl font-medium leading-[1.12] text-cream text-balance sm:text-5xl">
              Curious to see the palms{" "}
              <span className="italic text-sand">behind the stories?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-cream/70">
              Every story in this journal was written among the nursery rows.
              Come walk them with us — the collection reads best in person.
            </p>
          </Reveal>
          <Reveal
            delay={0.22}
            className="mt-9 flex flex-wrap justify-center gap-4"
          >
            <a
              href="#/products"
              className={cn(
                ctaBase,
                "bg-white text-forest hover:bg-mist hover:shadow-xl hover:shadow-black/25"
              )}
            >
              Explore the Collection
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </span>
            </a>
            <a
              href="#/contact"
              className={cn(
                ctaBase,
                "border border-white/45 bg-white/10 text-white backdrop-blur-sm hover:bg-white hover:text-forest hover:shadow-xl hover:shadow-black/25"
              )}
            >
              <span className="transition-transform duration-300 group-hover:-translate-x-1">
                <Phone className="h-4 w-4" aria-hidden="true" />
              </span>
              Talk to a Specialist
            </a>
          </Reveal>
        </div>
      </section>
    </>
  );
}
