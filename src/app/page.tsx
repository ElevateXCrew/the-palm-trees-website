"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { EASE } from "@/lib/motion";
import { parseHash, routeToHash, VIEW_TITLES, type Route } from "@/lib/router";
import { getProduct } from "@/lib/products";
import { getProductDetail } from "@/lib/product-details";
import { getPost } from "@/lib/blog";
import { SITE, type View } from "@/lib/site";
import { Navbar } from "@/components/palm/navbar";
import { Footer } from "@/components/palm/footer";
import { PageHome } from "@/components/palm/page-home";

/* Non-home pages are code-split so the first paint only downloads Home. */
const PageProducts = React.lazy(() =>
  import("@/components/palm/page-products").then((m) => ({ default: m.PageProducts }))
);
const PageProductDetail = React.lazy(() =>
  import("@/components/palm/page-product-detail").then((m) => ({ default: m.PageProductDetail }))
);
const PageProduct = React.lazy(() =>
  import("@/components/palm/page-product").then((m) => ({ default: m.PageProduct }))
);
const PageGallery = React.lazy(() =>
  import("@/components/palm/page-gallery").then((m) => ({ default: m.PageGallery }))
);
const PageAbout = React.lazy(() =>
  import("@/components/palm/page-about").then((m) => ({ default: m.PageAbout }))
);
const PageBlog = React.lazy(() =>
  import("@/components/palm/page-blog").then((m) => ({ default: m.PageBlog }))
);
const PageBlogDetail = React.lazy(() =>
  import("@/components/palm/page-blog-detail").then((m) => ({ default: m.PageBlogDetail }))
);
const PageContact = React.lazy(() =>
  import("@/components/palm/page-contact").then((m) => ({ default: m.PageContact }))
);
const PagePrivacy = React.lazy(() =>
  import("@/components/palm/page-privacy").then((m) => ({ default: m.PagePrivacy }))
);

export default function Page() {
  const reduce = useReducedMotion();
  const [route, setRoute] = React.useState<Route>({
    view: "home",
    slug: null,
  });

  const applyRoute = React.useCallback((next: Route) => {
    setRoute(next);
    window.scrollTo(0, 0);
    document.title = VIEW_TITLES[next.view];
    /* Self-referencing canonical for the active view (hash SPA). */
    const hash = routeToHash(next.view, next.slug);
    const canonical = hash === "#/" ? `${SITE.url}/` : `${SITE.url}/${hash}`;
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonical;
  }, []);

  /* Hash router — deep links like #/products/medjool work on first load. */
  React.useEffect(() => {
    const onHashChange = () => applyRoute(parseHash(window.location.hash));
    if (window.location.hash) applyRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, [applyRoute]);

  const navigate = React.useCallback(
    (view: View, slug?: string) => {
      const target = routeToHash(view, slug);
      if (window.location.hash === target) {
        applyRoute({ view, slug: slug ?? null });
      } else {
        window.location.hash = target; // hashchange listener applies route
      }
    },
    [applyRoute]
  );

  const product =
    route.view === "product-detail" && route.slug
      ? getProduct(route.slug)
      : undefined;

  const detail =
    route.view === "product-detail" && route.slug
      ? getProductDetail(route.slug)
      : undefined;

  const post =
    route.view === "blog-detail" && route.slug ? getPost(route.slug) : undefined;

  /* Specific browser title for product detail pages. */
  React.useEffect(() => {
    if (route.view !== "product-detail") return;
    const name = product?.name ?? detail?.name;
    if (name) document.title = `${name} — The Palm Trees`;
  }, [route.view, product, detail]);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar
        view={route.view}
        onNavigate={navigate}
        solid={route.view === "product-detail"}
      />

      <AnimatePresence mode="wait">
        <motion.main
          key={`${route.view}-${route.slug ?? ""}`}
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.32, ease: EASE }}
          className="flex-1"
        >
          <React.Suspense fallback={<RouteFallback />}>
            {route.view === "home" && <PageHome onNavigate={navigate} />}
            {route.view === "products" && <PageProducts />}
            {route.view === "product-detail" &&
              (product ? (
                <PageProduct product={product} onNavigate={navigate} />
              ) : detail ? (
                <PageProductDetail detail={detail} />
              ) : (
                <NotFound onNavigate={navigate} label="This palm variety" />
              ))}
            {route.view === "gallery" && <PageGallery />}
            {route.view === "about" && <PageAbout />}
            {route.view === "blog" && <PageBlog />}
            {route.view === "blog-detail" &&
              (post ? (
                <PageBlogDetail post={post} onNavigate={navigate} />
              ) : (
                <NotFound onNavigate={navigate} label="This journal article" />
              ))}
            {route.view === "contact" && <PageContact onNavigate={navigate} />}
            {route.view === "privacy" && <PagePrivacy />}
          </React.Suspense>
        </motion.main>
      </AnimatePresence>

      <Footer onNavigate={navigate} />
    </div>
  );
}

/* Brief placeholder while a lazily-loaded page chunk arrives. */
function RouteFallback() {
  return (
    <div
      role="status"
      aria-label="Loading"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-4 bg-cream"
    >
      <span className="h-9 w-9 animate-spin rounded-full border-2 border-forest/20 border-t-forest" />
    </div>
  );
}

/* Graceful fallback when a hash points to an unknown slug. */
function NotFound({
  onNavigate,
  label,
}: {
  onNavigate: (view: View, slug?: string) => void;
  label: string;
}) {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center bg-cream px-6 text-center">
      <p className="font-serif text-6xl font-semibold text-mist">404</p>
      <h1 className="mt-4 font-serif text-3xl font-semibold text-forest">
        {label} could not be found.
      </h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you were looking for may have been moved or renamed. Explore
        the collection instead, or return to the home page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          onClick={() => onNavigate("products")}
          className="cursor-pointer rounded-full bg-forest px-7 py-3 text-sm font-semibold text-cream transition-all duration-300 hover:-translate-y-0.5 hover:bg-moss"
        >
          View Products
        </button>
        <button
          onClick={() => onNavigate("home")}
          className="cursor-pointer rounded-full border border-forest/30 px-7 py-3 text-sm font-semibold text-forest transition-all duration-300 hover:-translate-y-0.5 hover:border-forest hover:bg-forest hover:text-cream"
        >
          Back Home
        </button>
      </div>
    </section>
  );
}
