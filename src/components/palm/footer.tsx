"use client";

import * as React from "react";
import {
  Instagram,
  Facebook,
  Phone,
  Mail,
  MapPin,
  ArrowUpRight,
} from "lucide-react";
import { NAV_LINKS, SITE, SOCIALS, type View } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

const socialIcons = {
  instagram: Instagram,
  facebook: Facebook,
} as const;

interface FooterProps {
  onNavigate: (view: View, slug?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative mt-auto overflow-hidden bg-forest text-cream/80">
      <div className="relative mx-auto w-full max-w-7xl px-6 pb-4 pt-6 md:px-8 md:pt-8">
        <div className="grid gap-6 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <Logo className="text-cream" wordClassName="text-cream" />
            <p className="mt-4 max-w-sm text-[0.95rem] leading-relaxed text-cream/65">
              {SITE.description}
            </p>
            <div className="mt-4 flex items-center gap-3">
              {SOCIALS.map((s) => {
                const Icon = socialIcons[s.key];
                return (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-cream/70 transition-all duration-300 hover:-translate-y-1 hover:border-date-gold hover:bg-white/10 hover:text-date-gold"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer" className="md:col-span-2">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-sand">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="group inline-flex cursor-pointer items-center gap-1.5 text-[0.92rem] text-cream/70 transition-colors duration-300 hover:text-cream"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Collection links */}
          <div className="md:col-span-2">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-sand">
              Collection
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <button
                  onClick={() => onNavigate("products")}
                  className="cursor-pointer text-left text-[0.92rem] font-medium text-cream/85 transition-colors duration-300 hover:text-cream"
                >
                  All Six Varieties
                </button>
              </li>
              {PRODUCTS.slice(0, 3).map((p) => (
                <li key={p.slug}>
                  <button
                    onClick={() => onNavigate("product-detail", p.slug)}
                    className="cursor-pointer text-left text-[0.92rem] text-cream/70 transition-colors duration-300 hover:text-cream"
                  >
                    {p.name}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => onNavigate("blog")}
                  className="cursor-pointer text-left text-[0.92rem] text-cream/70 transition-colors duration-300 hover:text-cream"
                >
                  The Journal
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h3 className="text-[0.68rem] font-semibold uppercase tracking-[0.32em] text-sand">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-[0.92rem]">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-date-gold" aria-hidden="true" />
                <span className="text-cream/70">{SITE.address}</span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-date-gold" aria-hidden="true" />
                <a
                  href={SITE.phoneHref}
                  className="text-cream/70 transition-colors hover:text-cream"
                >
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-date-gold" aria-hidden="true" />
                <a
                  href={SITE.emailHref}
                  className="text-cream/70 transition-colors hover:text-cream"
                >
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div
          className={cn(
            "mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-4 text-[0.8rem] text-cream/45 sm:flex-row"
          )}
        >
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights
            reserved.
          </p>
          <p className="text-cream/60">Developed by ElevateXCrew</p>
          <div className="flex flex-col items-center gap-1.5 text-center sm:flex-row sm:gap-4 sm:text-right">
            <p>
              Dubai · United Arab Emirates — Demonstration site; imagery &
              details are placeholders.
            </p>
            <button
              onClick={() => onNavigate("privacy")}
              className="cursor-pointer text-[0.8rem] text-cream/60 underline decoration-cream/25 underline-offset-4 transition-colors duration-300 hover:text-cream"
            >
              Privacy &amp; Terms
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
