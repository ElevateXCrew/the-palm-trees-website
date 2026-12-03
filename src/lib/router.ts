/* ------------------------------------------------------------------ */
/*  Hash router — every page and detail page gets its own deep-        */
/*  linkable URL (#/products/medjool) while remaining a static SPA.    */
/* ------------------------------------------------------------------ */

import type { View } from "./site";

export interface Route {
  view: View;
  slug: string | null;
}

const TOP_LEVEL_VIEWS: View[] = [
  "home",
  "products",
  "gallery",
  "about",
  "blog",
  "contact",
  "privacy",
];

/** Parse a location hash (e.g. "#/products/medjool") into a Route. */
export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, "").replace(/\/+$/, "");
  if (!clean) return { view: "home", slug: null };

  const [head, ...rest] = clean.split("/");
  const slug = rest.length > 0 ? decodeURIComponent(rest.join("/")) : null;

  if (slug) {
    if (head === "products") return { view: "product-detail", slug };
    if (head === "blog") return { view: "blog-detail", slug };
  }

  if (TOP_LEVEL_VIEWS.includes(head as View)) {
    return { view: head as View, slug: null };
  }

  return { view: "home", slug: null };
}

/** Convert a View (+ optional slug) into the canonical hash URL. */
export function routeToHash(view: View, slug?: string | null): string {
  switch (view) {
    case "home":
      return "#/";
    case "products":
      return "#/products";
    case "gallery":
      return "#/gallery";
    case "about":
      return "#/about";
    case "blog":
      return "#/blog";
    case "contact":
      return "#/contact";
    case "privacy":
      return "#/privacy";
    case "product-detail":
      return slug ? `#/products/${slug}` : "#/products";
    case "blog-detail":
      return slug ? `#/blog/${slug}` : "#/blog";
    default:
      return "#/";
  }
}

/** Browser tab titles per route — slugs are resolved by the caller. */
export const VIEW_TITLES: Record<View, string> = {
  home: "The Palm Trees — Dubai’s Finest Date Palms",
  products: "The Collection — The Palm Trees",
  "product-detail": "Variety — The Palm Trees",
  gallery: "Gallery — The Palm Trees",
  about: "About Us — The Palm Trees",
  blog: "Journal — The Palm Trees",
  "blog-detail": "Journal — The Palm Trees",
  contact: "Contact — The Palm Trees",
  privacy: "Privacy & Terms — The Palm Trees",
};
