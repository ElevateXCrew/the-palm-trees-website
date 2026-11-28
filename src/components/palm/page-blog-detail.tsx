"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Phone } from "lucide-react";
import { IMAGES, type View } from "@/lib/site";
import { getRelatedPosts, type BlogBlock, type Post } from "@/lib/blog";
import { EASE } from "@/lib/motion";
import { LuxuryButton } from "./luxury-button";
import { Reveal, SectionHeading } from "./reveal";
import { cn } from "@/lib/utils";

interface PageBlogDetailProps {
  post: Post;
  onNavigate: (view: View, slug?: string) => void;
}

export function PageBlogDetail({ post, onNavigate }: PageBlogDetailProps) {
  const reduce = useReducedMotion();
  const related = getRelatedPosts(post.slug, 2);

  /* Editorial block renderer — switch on the BlogBlock discriminant. */
  const renderBlock = (block: BlogBlock, i: number) => {
    switch (block.type) {
      case "p":
        return (
          <p
            className={cn(
              i > 0 && "mt-6",
              i === 0
                ? "text-[1.1rem] leading-[1.85] text-ink/85"
                : "text-[1.02rem] leading-[1.9] text-ink/80"
            )}
          >
            {block.text}
          </p>
        );
      case "h2":
        return (
          <div className="mt-12">
            <span
              className="mb-3 block h-px w-10 bg-date-gold"
              aria-hidden="true"
            />
            <h2 className="font-serif text-3xl font-semibold text-forest">
              {block.text}
            </h2>
          </div>
        );
      case "quote":
        return (
          <blockquote className="mt-10 rounded-2xl border-l-2 border-date-gold bg-mist/50 px-7 py-6 font-serif text-[1.4rem] italic leading-relaxed text-forest">
            {block.text}
            {block.cite && (
              <footer className="mt-3 font-sans text-[0.72rem] font-semibold uppercase not-italic tracking-[0.24em] text-moss">
                — {block.cite}
              </footer>
            )}
          </blockquote>
        );
      case "list":
        return (
          <ul className="mt-6 space-y-3">
            {block.items.map((item) => (
              <li
                key={item}
                className="flex items-start gap-3 text-[1.02rem] leading-[1.7] text-ink/80"
              >
                <Check
                  className="mt-1.5 h-4 w-4 shrink-0 text-moss"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        );
    }
  };

  return (
    <>
      {/* ================= HERO BAND ================= */}
      <section
        aria-label={`${post.title} — article hero`}
        className="relative flex min-h-[62vh] items-end overflow-hidden bg-forest-deep"
      >
        <div className="absolute inset-0">
          <Image
            src={post.image.src}
            alt={post.image.alt}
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

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-16 pt-36 md:px-8">
          <motion.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 34 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
          >
            <button
              onClick={() => onNavigate("blog")}
              className="group -ml-3.5 -my-3.5 inline-flex cursor-pointer items-center gap-2.5 p-3.5 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/60 transition-colors duration-300 hover:text-white"
            >
              <ArrowLeft
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-1"
                aria-hidden="true"
              />
              Back to Journal
            </button>
            <div className="mt-2">
              <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-cream backdrop-blur-md">
                {post.category}
              </span>
            </div>
            <h1 className="mt-5 max-w-3xl font-serif text-4xl font-medium leading-[1.08] text-white text-balance sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>
            <p className="mt-6 text-[0.85rem] text-white/70">
              {post.date} · {post.readTime} · By {post.author.name}
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= ARTICLE BODY ================= */}
      <section aria-label="Article content" className="bg-white">
        <article className="mx-auto max-w-3xl px-6 py-16 md:py-20">
          {post.blocks.map((block, i) => (
            <Reveal
              key={`${block.type}-${i}`}
              delay={Math.min(i * 0.05, 0.25)}
            >
              {renderBlock(block, i)}
            </Reveal>
          ))}

          {/* Author card */}
          <Reveal delay={0.15} className="mt-14">
            <div className="flex items-center gap-5 rounded-[1.5rem] border border-forest/10 bg-cream p-6">
              <span
                aria-hidden="true"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-forest font-serif text-xl font-semibold text-cream"
              >
                {post.author.name.charAt(0)}
              </span>
              <div className="min-w-0">
                <p className="font-serif text-xl font-semibold text-forest">
                  {post.author.name}
                </p>
                <p className="mt-1 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-moss">
                  {post.author.role}
                </p>
                <p className="mt-2.5 text-[0.8rem] leading-relaxed text-muted-foreground">
                  Editorial demonstration content — replace with the
                  client’s authored stories.
                </p>
              </div>
            </div>
          </Reveal>
        </article>
      </section>

      {/* ================= RELATED READING ================= */}
      <section
        aria-label="Related reading"
        className="border-t border-forest/8 bg-cream"
      >
        <div className="mx-auto w-full max-w-7xl px-6 py-20 md:px-8 lg:py-24">
          <SectionHeading
            align="left"
            eyebrow="Related Reading"
            title={
              <>
                Keep <span className="italic text-moss">reading</span>.
              </>
            }
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {related.map((r, i) => (
              <Reveal key={r.slug} delay={i * 0.09} className="h-full">
                <button
                  onClick={() => onNavigate("blog-detail", r.slug)}
                  aria-label={`Read the story: ${r.title}`}
                  className="group flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[1.5rem] border border-forest/10 bg-white text-left transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_26px_50px_-18px_rgba(18,61,42,0.3)]"
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={r.image.src}
                      alt={r.image.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, 50vw"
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
                        {r.category}
                      </span>
                      <span className="shrink-0 text-[0.7rem] font-medium text-muted-foreground">
                        {r.date}
                      </span>
                    </div>
                    <h3 className="mt-3.5 font-serif text-[1.35rem] font-semibold leading-snug text-forest transition-colors duration-300 group-hover:text-moss">
                      {r.title}
                    </h3>
                    <p className="mt-2.5 line-clamp-3 flex-1 text-[0.92rem] leading-relaxed text-muted-foreground">
                      {r.excerpt}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[0.85rem] font-semibold text-forest transition-colors duration-300 group-hover:text-moss">
                      Read More
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1.5"
                        aria-hidden="true"
                      />
                    </span>
                  </article>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= ENQUIRY CTA ================= */}
      <section
        aria-label="Enquire about date palms"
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
          <div
            className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-28 text-center md:py-36">
          <Reveal>
            <h2 className="font-serif text-4xl font-medium leading-[1.12] text-white text-balance sm:text-5xl">
              Interested in palms{" "}
              <span className="italic text-sand">of your own?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/75">
              From a single courtyard specimen to a full avenue, our
              specialists help you choose, plant and care for the palms your
              space deserves.
            </p>
          </Reveal>
          <Reveal
            delay={0.25}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <LuxuryButton
              size="lg"
              variant="white"
              onClick={() => onNavigate("contact")}
              icon={<Phone className="h-4 w-4" aria-hidden="true" />}
              iconSide="left"
            >
              Enquire Now
            </LuxuryButton>
            <LuxuryButton
              size="lg"
              variant="light"
              onClick={() => onNavigate("products")}
              icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
            >
              Explore the Collection
            </LuxuryButton>
          </Reveal>
        </div>
      </section>
    </>
  );
}
