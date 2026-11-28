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
  home: "Nakhla — Dubai's Finest Date Palms",
  products: "The Collection — Nakhla Date Palm House",
  "product-detail": "Variety — Nakhla Date Palm House",
  gallery: "Gallery — Nakhla Date Palm House",
  about: "About Us — Nakhla Date Palm House",
  blog: "Journal — Nakhla Date Palm House",
  "blog-detail": "Journal — Nakhla Date Palm House",
  contact: "Contact — Nakhla Date Palm House",
};
