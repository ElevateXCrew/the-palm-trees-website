"use client";

import * as React from "react";
import Image from "next/image";
import emailjs from "@emailjs/browser";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { IMAGES, SITE, SUBJECT_OPTIONS, type View } from "@/lib/site";
import { EASE } from "@/lib/motion";
import { LuxuryButton } from "./luxury-button";
import { Reveal, SectionHeading } from "./reveal";
import { cn } from "@/lib/utils";

/* ---------------- Validation schema ---------------- */

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name."),
  email: z.email("Please enter a valid email address."),
  phone: z
    .string()
    .trim()
    .optional()
    .refine(
      (v) => !v || /^[+\d][\d\s()-]{6,}$/.test(v),
      "Please enter a valid phone number."
    ),
  subject: z.string().min(1, "Please choose a subject."),
  message: z
    .string()
    .trim()
    .min(10, "Please tell us a little more (at least 10 characters)."),
});

type ContactValues = z.infer<typeof contactSchema>;

const infoCards = [
  {
    icon: Phone,
    label: "Phone",
    value: SITE.phone,
    href: SITE.phoneHref,
    hint: "Sat – Thu, 9:00 AM – 6:00 PM",
  },
  {
    icon: Mail,
    label: "Email",
    value: SITE.email,
    href: SITE.emailHref,
    hint: "We reply within one business day",
  },
  {
    icon: MapPin,
    label: "Location",
    value: SITE.address,
    hint: "Nursery visits by appointment",
  },
  {
    icon: Clock,
    label: "Hours",
    value: SITE.hours,
    hint: "Closed on Fridays",
  },
] as const;

interface PageContactProps {
  onNavigate?: (view: View) => void;
}

export function PageContact({ onNavigate }: PageContactProps) {
  const reduce = useReducedMotion();
  const [submitted, setSubmitted] = React.useState(false);
  const [submitError, setSubmitError] = React.useState<string | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { name: "", email: "", phone: "", subject: "", message: "" },
  });

  const subject = watch("subject");

  const onSubmit = async (values: ContactValues) => {
    setSubmitError(null);

    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setSubmitError(
        "The email form is not configured yet. Please call or WhatsApp us instead."
      );
      return;
    }

    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name,
          from_email: values.email,
          reply_to: values.email,
          phone: values.phone || "Not provided",
          subject: values.subject,
          message: values.message,
          submitted_at: new Date().toLocaleString("en-AE", {
            dateStyle: "medium",
            timeStyle: "short",
          }),
        },
        { publicKey }
      );
      setSubmitted(true);
    } catch {
      setSubmitError(
        "We could not send your message right now. Please try again or contact us on WhatsApp."
      );
    }
  };

  return (
    <>
      {/* ================= HERO BAND ================= */}
      <section
        aria-label="Contact hero"
        className="relative flex min-h-[56vh] items-end overflow-hidden bg-forest-deep"
      >
        <div className="absolute inset-0">
          <Image
            src={IMAGES.heroGrove.src}
            alt={IMAGES.heroGrove.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_42%]"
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
            <span className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-sand">
              <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
              Contact Us
            </span>
            <h1 className="mt-5 max-w-2xl font-serif text-5xl font-medium leading-[1.06] text-white sm:text-6xl">
              Begin the <span className="italic text-sand">Conversation</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/75">
              Whether you are imagining a single statement palm or a grove for
              a grand estate — we would love to hear about your space.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ================= CONTENT ================= */}
      <section aria-label="Contact form and details" className="bg-cream">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-6 py-20 md:px-8 lg:grid-cols-12 lg:py-24">
          {/* ---------- Form ---------- */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="rounded-[2rem] border border-forest/10 bg-white p-7 shadow-[0_20px_60px_-30px_rgba(18,61,42,0.25)] sm:p-10">
                {submitted ? (
                  /* -------- Demo success state -------- */
                  <motion.div
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE }}
                    className="flex flex-col items-center py-10 text-center"
                    role="status"
                  >
                    <span className="animate-pulse-ring flex h-16 w-16 items-center justify-center rounded-full bg-mist text-moss">
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    </span>
                    <h2 className="mt-6 font-serif text-3xl font-semibold text-forest">
                      Your inquiry has been sent
                    </h2>
                    <p className="mt-4 max-w-md leading-relaxed text-muted-foreground">
                      Thank you — our palm specialists will review your project
                      and reply within one business day.
                    </p>
                    <div className="mt-8 flex flex-wrap justify-center gap-4">
                      <LuxuryButton
                        variant="outline"
                        onClick={() => {
                          reset();
                          setSubmitted(false);
                        }}
                        icon={<RotateCcw className="h-4 w-4" aria-hidden="true" />}
                        iconSide="left"
                      >
                        Send Another Inquiry
                      </LuxuryButton>
                      {onNavigate && (
                        <LuxuryButton
                          onClick={() => onNavigate("products")}
                          icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                        >
                          Explore the Product
                        </LuxuryButton>
                      )}
                    </div>
                  </motion.div>
                ) : (
                  <>
                    <p className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-moss">
                      Inquiry Form
                    </p>
                    <h2 className="mt-3 font-serif text-3xl font-semibold text-forest">
                      Tell us about your space
                    </h2>

                    <form
                      onSubmit={handleSubmit(onSubmit)}
                      noValidate
                      className="mt-8 grid gap-5 sm:grid-cols-2"
                    >
                      {/* Name */}
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="name">
                          Full Name <span className="text-date-gold">*</span>
                        </Label>
                        <Input
                          id="name"
                          placeholder="e.g. Sarah Al Mansoori"
                          autoComplete="name"
                          aria-invalid={!!errors.name}
                          className={cn(
                            "h-12 rounded-xl border-forest/15 bg-cream/60 px-4 transition-colors focus-visible:bg-white",
                            errors.name && "border-destructive/60"
                          )}
                          {...register("name")}
                        />
                        {errors.name && (
                          <p className="text-xs font-medium text-destructive">
                            {errors.name.message}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="email">
                          Email Address <span className="text-date-gold">*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="you@example.com"
                          autoComplete="email"
                          aria-invalid={!!errors.email}
                          className={cn(
                            "h-12 rounded-xl border-forest/15 bg-cream/60 px-4 transition-colors focus-visible:bg-white",
                            errors.email && "border-destructive/60"
                          )}
                          {...register("email")}
                        />
                        {errors.email && (
                          <p className="text-xs font-medium text-destructive">
                            {errors.email.message}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          type="tel"
                          placeholder="+971 50 000 0000"
                          autoComplete="tel"
                          aria-invalid={!!errors.phone}
                          className={cn(
                            "h-12 rounded-xl border-forest/15 bg-cream/60 px-4 transition-colors focus-visible:bg-white",
                            errors.phone && "border-destructive/60"
                          )}
                          {...register("phone")}
                        />
                        {errors.phone && (
                          <p className="text-xs font-medium text-destructive">
                            {errors.phone.message}
                          </p>
                        )}
                      </div>

                      {/* Subject */}
                      <div className="flex flex-col gap-2">
                        <Label htmlFor="subject">
                          Subject <span className="text-date-gold">*</span>
                        </Label>
                        <Select
                          value={subject}
                          onValueChange={(v) => setValue("subject", v, { shouldValidate: true })}
                        >
                          <SelectTrigger
                            id="subject"
                            aria-invalid={!!errors.subject}
                            className={cn(
                              "h-12 w-full rounded-xl border-forest/15 bg-cream/60 px-4 transition-colors focus-visible:bg-white",
                              errors.subject && "border-destructive/60"
                            )}
                          >
                            <SelectValue placeholder="Choose a subject" />
                          </SelectTrigger>
                          <SelectContent className="rounded-xl border-forest/15">
                            {SUBJECT_OPTIONS.map((opt) => (
                              <SelectItem
                                key={opt}
                                value={opt}
                                className="rounded-lg focus:bg-mist"
                              >
                                {opt}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {errors.subject && (
                          <p className="text-xs font-medium text-destructive">
                            {errors.subject.message}
                          </p>
                        )}
                      </div>

                      {/* Message */}
                      <div className="flex flex-col gap-2 sm:col-span-2">
                        <Label htmlFor="message">
                          Message <span className="text-date-gold">*</span>
                        </Label>
                        <Textarea
                          id="message"
                          placeholder="Tell us about your garden, estate or project — size, location, timelines…"
                          rows={6}
                          aria-invalid={!!errors.message}
                          className={cn(
                            "resize-none rounded-xl border-forest/15 bg-cream/60 px-4 py-3.5 transition-colors focus-visible:bg-white",
                            errors.message && "border-destructive/60"
                          )}
                          {...register("message")}
                        />
                        {errors.message && (
                          <p className="text-xs font-medium text-destructive">
                            {errors.message.message}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-col items-start justify-between gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-end">
                        {submitError && (
                          <p
                            role="alert"
                            className="mr-auto text-sm font-medium text-destructive sm:text-right"
                          >
                            {submitError}
                          </p>
                        )}
                        <LuxuryButton
                          type="submit"
                          size="lg"
                          disabled={isSubmitting}
                          icon={
                            isSubmitting ? (
                              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            ) : (
                              <ArrowRight className="h-4 w-4" aria-hidden="true" />
                            )
                          }
                          className="w-full sm:w-auto"
                        >
                          {isSubmitting ? "Sending…" : "Submit Inquiry"}
                        </LuxuryButton>
                      </div>
                    </form>
                  </>
                )}
              </div>
            </Reveal>
          </div>

          {/* ---------- Info side ---------- */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            <div className="grid gap-4 sm:grid-cols-2">
              {infoCards.map((card, i) => {
                const Icon = card.icon;
                const inner = (
                  <>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mist text-moss transition-colors duration-300 group-hover:bg-forest group-hover:text-cream">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </span>
                    <p className="mt-4 text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-moss">
                      {card.label}
                    </p>
                    <p className="mt-1.5 text-[0.95rem] font-semibold leading-snug text-forest break-words [overflow-wrap:anywhere]">
                      {card.value}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">{card.hint}</p>
                  </>
                );
                return (
                  <Reveal key={card.label} delay={i * 0.08} className="h-full">
                    {"href" in card && card.href ? (
                      <a
                        href={card.href}
                        className="group flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-6 transition-all duration-400 hover:-translate-y-1 hover:border-forest/20 hover:shadow-[0_18px_44px_-16px_rgba(18,61,42,0.28)]"
                      >
                        {inner}
                      </a>
                    ) : (
                      <div className="group flex h-full flex-col rounded-2xl border border-forest/10 bg-white p-6 transition-all duration-400 hover:-translate-y-1 hover:border-forest/20 hover:shadow-[0_18px_44px_-16px_rgba(18,61,42,0.28)]">
                        {inner}
                      </div>
                    )}
                  </Reveal>
                );
              })}
            </div>

            {/* Image card */}
            <Reveal delay={0.38} className="flex-1">
              <div className="group relative min-h-[16rem] flex-1 overflow-hidden rounded-[1.75rem]">
                <Image
                  src={IMAGES.gardenEvent.src}
                  alt={IMAGES.gardenEvent.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-[1.3s] ease-out group-hover:scale-108"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-forest-deep/15 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <p className="font-serif text-xl font-semibold italic text-white">
                    Nursery visits by appointment
                  </p>
                  <p className="mt-1 text-[0.8rem] text-white/70">
                    Walk the rows with a specialist and choose your palm in
                    person.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
