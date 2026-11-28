"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";
import type { View } from "@/lib/site";
import { Navbar } from "@/components/palm/navbar";
import { Footer } from "@/components/palm/footer";
import { PageHome } from "@/components/palm/page-home";
import { PageProduct } from "@/components/palm/page-product";
import { PageContact } from "@/components/palm/page-contact";

export default function Page() {
  const reduce = useReducedMotion();
  const [view, setView] = React.useState<View>("home");

  const navigate = React.useCallback((next: View) => {
    setView(next);
    /* Jump to top instantly; the new view then fades in. */
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar view={view} onNavigate={navigate} />

      <AnimatePresence mode="wait">
        <motion.main
          key={view}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 26 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={
            reduce ? { opacity: 0 } : { opacity: 0, y: -18 }
          }
          transition={{ duration: 0.5, ease: EASE }}
          className="flex-1"
        >
          {view === "home" && <PageHome onNavigate={navigate} />}
          {view === "product" && <PageProduct onNavigate={navigate} />}
          {view === "contact" && <PageContact onNavigate={navigate} />}
        </motion.main>
      </AnimatePresence>

      <Footer onNavigate={navigate} />
    </div>
  );
}
