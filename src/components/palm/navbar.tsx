"use client";

import * as React from "react";
import { Menu, Phone } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { NAV_LINKS, SITE, type View } from "@/lib/site";
import { Logo } from "./logo";
import { LuxuryButton } from "./luxury-button";
import { ArrowRight } from "lucide-react";

interface NavbarProps {
  view: View;
  onNavigate: (view: View) => void;
}

export function Navbar({ view, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (v: View) => {
    setOpen(false);
    onNavigate(v);
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        scrolled
          ? "border-b border-forest/10 bg-white/90 shadow-[0_8px_30px_rgba(18,61,42,0.08)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between px-6 md:px-8"
      >
        <button
          onClick={() => go("home")}
          aria-label="The Palm Trees — go to home page"
          className="cursor-pointer transition-transform duration-300 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Logo
            markClassName={scrolled ? "" : ""}
            wordClassName={scrolled ? "text-forest" : "text-white"}
            className={scrolled ? "text-forest" : "text-white"}
          />
        </button>

        {/* Desktop links */}
        <div className="hidden items-center gap-5 lg:flex lg:gap-7">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              onClick={() => go(link.id)}
              data-active={view === link.id}
              className={cn(
                "nav-link cursor-pointer text-[0.8rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 xl:text-[0.83rem] xl:tracking-[0.16em]",
                scrolled
                  ? view === link.id
                    ? "text-forest"
                    : "text-ink/70 hover:text-forest"
                  : view === link.id
                    ? "text-white"
                    : "text-white/75 hover:text-white"
              )}
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a
            href={SITE.phoneHref}
            className={cn(
              "hidden items-center gap-2 text-[0.8rem] font-semibold tracking-wide transition-colors duration-300 xl:flex",
              scrolled ? "text-forest hover:text-moss" : "text-white/85 hover:text-white"
            )}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            {SITE.phone}
          </a>

          <LuxuryButton
            size="sm"
            onClick={() => go("products")}
            variant={scrolled ? "primary" : "light"}
            icon={<ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />}
            className="hidden sm:inline-flex"
          >
            Explore Products
          </LuxuryButton>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                aria-label="Open navigation menu"
                  className={cn(
                    "inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border transition-colors duration-300 lg:hidden",
                  scrolled
                    ? "border-forest/20 text-forest hover:bg-mist"
                    : "border-white/30 text-white hover:bg-white/10"
                )}
              >
                <Menu className="h-5 w-5" aria-hidden="true" />
              </button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[85vw] max-w-sm border-forest/10 bg-cream p-0"
            >
              <SheetHeader className="border-b border-forest/10 px-6 py-5">
                <SheetTitle asChild>
                  <div>
                    <Logo markClassName="!h-9 !w-9" className="text-forest" />
                  </div>
                </SheetTitle>
                <SheetDescription className="sr-only">
                  The Palm Trees site navigation menu
                </SheetDescription>
              </SheetHeader>
              <div className="flex flex-col px-6 py-8">
                <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                  Navigate
                </span>
                <div className="mt-5 flex flex-col">
                  {NAV_LINKS.map((link) => (
                    <button
                      key={link.id}
                      onClick={() => go(link.id)}
                      className={cn(
                        "group flex cursor-pointer items-center justify-between border-b border-forest/8 py-4 text-left font-serif text-2xl font-medium transition-colors",
                        view === link.id
                          ? "text-moss"
                          : "text-forest hover:text-moss"
                      )}
                    >
                      {link.label}
                      <ArrowRight
                        className="h-4 w-4 -translate-x-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
                <LuxuryButton
                  className="mt-8 w-full"
                  onClick={() => go("products")}
                  icon={<ArrowRight className="h-4 w-4" aria-hidden="true" />}
                >
                  Explore Products
                </LuxuryButton>
                <div className="mt-8 rounded-2xl bg-mist/70 p-5">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-moss">
                    Speak with us
                  </p>
                  <a
                    href={SITE.phoneHref}
                    className="mt-2 block text-sm font-semibold text-forest"
                  >
                    {SITE.phone}
                  </a>
                  <a
                    href={SITE.emailHref}
                    className="mt-1 block text-sm text-ink/70"
                  >
                    {SITE.email}
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
