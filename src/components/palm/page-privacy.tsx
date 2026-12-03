"use client";

import * as React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Mail, Phone, ShieldCheck } from "lucide-react";
import { SITE } from "@/lib/site";
import { fadeUp, heroStagger } from "@/lib/motion";
import { Reveal, SectionHeading } from "./reveal";

/* ------------------------------------------------------------------ */
/*  Privacy & Terms — written for The Palm Trees under UAE law         */
/*  (Federal Decree-Law No. 45 of 2021 — Personal Data Protection).   */
/* ------------------------------------------------------------------ */

const PRIVACY_SECTIONS: Array<{ heading: string; paragraphs: string[] }> = [
  {
    heading: "1. Who we are",
    paragraphs: [
      "The Palm Trees (“we”, “us”), based in Dubai, United Arab Emirates, is the controller of the personal information you share with us through this website, our contact form, WhatsApp and phone. We handle your data in line with the UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data (PDPL) and other applicable UAE regulations.",
    ],
  },
  {
    heading: "2. Information we collect",
    paragraphs: [
      "When you reach out to us or place an order, we collect only what we need to serve you well: your name, email address, phone number, the subject and message of your enquiry, and — for orders — the variety chosen, required trunk height, quantity, delivery location and any site notes you share.",
      "We may also record basic technical details such as browser type, device and the pages you visit, kept automatically for security and to understand how the site is used.",
    ],
  },
  {
    heading: "3. How we use your information",
    paragraphs: [
      "We use your details to answer your enquiry, prepare a tailored quotation, schedule and carry out delivery and professional planting, provide after-care guidance, fulfil legal obligations, and improve the experience we offer online.",
      "Marketing or seasonal updates are sent only where you have asked for them — you can opt out at any time by replying or contacting us.",
    ],
  },
  {
    heading: "4. Legal grounds and your consent",
    paragraphs: [
      "We process your data because you consented when you submitted the form or messaged us, because we need it to perform an agreement you asked for, or because we have a legitimate business interest that does not override your rights. You may withdraw consent whenever you wish — a message to our email is enough.",
    ],
  },
  {
    heading: "5. Who we share it with",
    paragraphs: [
      "We share information only with the parties who help us deliver — our delivery and planting team, the nursery partners who supply specimens, and the service providers that power our enquiry form. We may disclose data to UAE authorities where the law requires it.",
      "We never sell your personal data.",
    ],
  },
  {
    heading: "6. How long we keep it",
    paragraphs: [
      "Enquiry records are kept only for as long as they are useful for the purpose you shared them for, or for as long as UAE law requires — after which they are deleted or anonymised.",
    ],
  },
  {
    heading: "7. Your rights",
    paragraphs: [
      "Under the PDPL you may ask us to access the personal data we hold about you, correct anything inaccurate, request deletion, object to certain processing, and — where it applies — receive your data in a portable form. Write to us at the email below and we will respond within the timeframe the law sets.",
    ],
  },
  {
    heading: "8. Transfers outside the UAE",
    paragraphs: [
      "Some of our service providers may process data on servers outside the United Arab Emirates. Where that happens, we take reasonable steps to ensure your information receives a level of protection consistent with the PDPL.",
    ],
  },
  {
    heading: "9. Cookies and local storage",
    paragraphs: [
      "This website stores small pieces of data in your browser to remember essentials such as your session and preferences, and to measure which pages are useful. You can block or clear these in your browser settings at any time — the site will still work, though some comforts may be lost.",
    ],
  },
  {
    heading: "10. Children",
    paragraphs: [
      "Our services are directed at adults and businesses. We do not knowingly collect personal data from anyone under the age of 18 without the consent of a parent or guardian.",
    ],
  },
  {
    heading: "11. Keeping it safe",
    paragraphs: [
      "We apply reasonable technical and organisational safeguards to protect your information. No method of transmission over the internet is completely secure, but we treat your data with the same care we give our specimens.",
    ],
  },
  {
    heading: "12. Changes to this policy",
    paragraphs: [
      "We may update this page when our practices or the law change. The latest version will always be published here with a revised date.",
    ],
  },
];

const TERMS_SECTIONS: Array<{ heading: string; paragraphs: string[] }> = [
  {
    heading: "1. About these terms",
    paragraphs: [
      "These terms govern your use of thepalmtrees.ae and any order you place with us. By using the website or confirming an order, you agree to them. Nothing in these terms limits your rights as a consumer under UAE law, including Federal Law No. 15 of 2020 on Consumer Protection.",
    ],
  },
  {
    heading: "2. Website information",
    paragraphs: [
      "The pages of this site describe our date palms and related services in good faith. Care guidance is general in nature — local conditions vary, and specific horticultural advice for your site is given personally by our team. Prices, sizes and availability shown online may change without notice until an order is confirmed.",
    ],
  },
  {
    heading: "3. Quotations and orders",
    paragraphs: [
      "All quotations are indicative until confirmed. An order is placed through WhatsApp, phone or email and becomes binding only when we send written confirmation of the variety, trunk height, quantity, price and delivery date. We reserve the right to decline any order.",
    ],
  },
  {
    heading: "4. Pricing and payment",
    paragraphs: [
      "All prices are in UAE dirhams (AED) and are stated per specimen at the trunk height selected. Delivery and professional planting are quoted separately where they apply. Any VAT or applicable charges will be shown clearly before you confirm. The agreed price is fixed once your order is confirmed in writing.",
    ],
  },
  {
    heading: "5. Delivery and planting",
    paragraphs: [
      "We schedule delivery and planting with you in advance and ask for reasonable site access on the agreed day. Delays caused by access restrictions, weather or events beyond reasonable control will be handled by rescheduling rather than penalty. Risk in the specimen passes to you on delivery at the agreed location.",
    ],
  },
  {
    heading: "6. Living products",
    paragraphs: [
      "Every palm is a living organism. Height, crown fullness, fruiting and appearance naturally vary between specimens, and photographs on this site are indicative rather than contractual. We inspect each tree before it leaves the nursery — if a specimen arrives damaged, tell us within24 hours and we will make it right.",
    ],
  },
  {
    heading: "7. Changes and cancellations",
    paragraphs: [
      "Changes or cancellations made before confirmation cost nothing. After confirmation but before dispatch, we will do our best to accommodate you and may retain amounts already committed. Once a specimen has been planted, cancellations are governed by the agreement you signed with our team.",
    ],
  },
  {
    heading: "8. Intellectual property",
    paragraphs: [
      "All content on this website — text, photography, the logo and the way it is presented — belongs to The Palm Trees or its licensors. You may view and share links for personal use; reproducing anything for commercial purposes needs our written consent.",
    ],
  },
  {
    heading: "9. Our liability",
    paragraphs: [
      "To the maximum extent permitted by UAE law, we are not liable for indirect or consequential losses arising from your use of this website. Our liability for any order is limited to the value of that order, except where the law does not allow such limits — your statutory consumer rights remain untouched.",
    ],
  },
  {
    heading: "10. Governing law",
    paragraphs: [
      "These terms are governed by the laws of the United Arab Emirates, and the courts of Dubai have exclusive jurisdiction to hear any dispute arising from them or from any order placed with us.",
    ],
  },
  {
    heading: "11. Changes to these terms",
    paragraphs: [
      "We may revise these terms from time to time. The version published on this page with its updated date is the one that applies.",
    ],
  },
];

function DocumentSection({
  eyebrow,
  title,
  accent,
  intro,
  sections,
}: {
  eyebrow: string;
  title: React.ReactNode;
  accent: string;
  intro: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
}) {
  return (
    <section aria-label={accent} className="bg-white">
      <div className="mx-auto w-full max-w-4xl px-6 py-16 md:px-8 lg:py-20">
        <SectionHeading
          align="left"
          eyebrow={eyebrow}
          title={title}
          description={intro}
          className="!items-start"
        />
        <div className="mt-10 space-y-9">
          {sections.map((s) => (
            <Reveal key={s.heading}>
              <article>
                <h3 className="font-serif text-xl font-semibold text-forest">
                  {s.heading}
                </h3>
                {s.paragraphs.map((p, i) => (
                  <p
                    key={i}
                    className="mt-3 leading-[1.85] text-ink/80"
                  >
                    {p}
                  </p>
                ))}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PagePrivacy() {
  const reduce = useReducedMotion();

  return (
    <>
      {/* ================= HERO BAND ================= */}
      <section
        aria-label="Privacy and terms"
        className="relative overflow-hidden bg-forest-deep"
      >
        <div
          aria-hidden="true"
          className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-sage/15 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-date-gold/15 blur-[120px]"
        />
        <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" aria-hidden="true" />

        <motion.div
          variants={reduce ? undefined : heroStagger}
          initial="hidden"
          animate="show"
          className="relative z-10 mx-auto w-full max-w-4xl px-6 pb-16 pt-32 md:px-8"
        >
          <motion.span
            variants={fadeUp}
            className="inline-flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.34em] text-sand"
          >
            <span className="h-px w-9 bg-sand/70" aria-hidden="true" />
            Legal
          </motion.span>
          <motion.h1
            variants={fadeUp}
            className="mt-6 font-display text-4xl font-normal leading-[1.06] text-white sm:text-5xl"
          >
            Privacy &amp;{" "}
            <span className="italic text-sand">Terms.</span>
          </motion.h1>
          <motion.p
            variants={fadeUp}
            className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            How we handle your information, and the terms behind every order —
            written plainly, in line with the laws of the United Arab Emirates.
          </motion.p>
          <motion.p
            variants={fadeUp}
            className="mt-4 text-[0.72rem] font-semibold uppercase tracking-[0.28em] text-white/50"
          >
            Last updated · 3 December 2026
          </motion.p>
        </motion.div>
      </section>

      {/* ================= PRIVACY POLICY ================= */}
      <DocumentSection
        eyebrow="Privacy Policy"
        title={
          <>
            Your information,{" "}
            <span className="italic text-moss">handled with care</span>.
          </>
        }
        accent="privacy policy"
        intro="This policy explains what we collect when you contact or order from The Palm Trees, why we collect it, and the rights you have under UAE data protection law."
        sections={PRIVACY_SECTIONS}
      />

      {/* ================= TERMS & CONDITIONS ================= */}
      <div className="bg-cream bg-[radial-gradient(ellipse_at_top,rgba(112,169,130,0.1),transparent_55%)]">
        <DocumentSection
          eyebrow="Terms & Conditions"
          title={
            <>
              The terms behind{" "}
              <span className="italic text-moss">every order</span>.
            </>
          }
          accent="terms and conditions"
          intro="These terms apply to your use of this website and to quotations and orders placed with us. They are designed to be fair to you and clear about what we promise."
          sections={TERMS_SECTIONS}
        />
      </div>

      {/* ================= CONTACT STRIP ================= */}
      <section
        aria-label="Questions about privacy or terms"
        className="border-t border-forest/10 bg-white"
      >
        <div className="mx-auto flex w-full max-w-4xl flex-col items-start gap-6 px-6 py-14 md:flex-row md:items-center md:justify-between md:px-8">
          <div>
            <div className="flex items-center gap-3">
              <ShieldCheck
                className="h-5 w-5 text-moss"
                aria-hidden="true"
              />
              <h2 className="font-serif text-2xl font-semibold text-forest">
                Questions about this page?
              </h2>
            </div>
            <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-muted-foreground">
              Write to us about your data or these terms — we answer every
              request personally.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={SITE.emailHref}
              className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {SITE.email}
            </a>
            <a
              href={SITE.phoneHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest/25 px-6 py-3 text-sm font-semibold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:border-forest hover:bg-mist"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
