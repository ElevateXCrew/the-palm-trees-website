/* ------------------------------------------------------------------ */
/*  Gallery — curated photography with categories for filtering.       */
/*  Items reuse the shared image pool so the client can swap files.    */
/* ------------------------------------------------------------------ */

export type GalleryCategory =
  | "Palms & Groves"
  | "Landscapes & Estates"
  | "Nursery & Craft";

export interface GalleryItem {
  src: string;
  alt: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  ratio: "tall" | "square" | "wide";
}

export const GALLERY_CATEGORIES: Array<GalleryCategory | "All"> = [
  "All",
  "Palms & Groves",
  "Landscapes & Estates",
  "Nursery & Craft",
];

export const GALLERY: GalleryItem[] = [
  {
    src: "/Pakistani Washington Palm/Pakistani Washington Palm-1.webp",
    alt: "Pakistani Washington palm tree standing in the nursery",
    title: "Nursery Specimen",
    caption: "A Pakistani Washington, selected and waiting",
    category: "Nursery & Craft",
    ratio: "tall",
  },
  {
    src: "/Pakistani Washington Palm/Pakistani Washington Palm-2.webp",
    alt: "Pakistani Washington palm tree with a full green crown",
    title: "Standing Tall",
    caption: "Clean trunk, generous crown — the Pakistani Washington signature",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/Coconut Palm Tree/Coconut palm tree-1.webp",
    alt: "Coconut palm tree with arching fronds",
    title: "Tropical Presence",
    caption: "A coconut palm bringing movement to the landscape",
    category: "Landscapes & Estates",
    ratio: "tall",
  },
  {
    src: "/Coconut Palm Tree/Coconut palm tree-2.webp",
    alt: "Close view of coconut palm fronds against the sky",
    title: "Frond Study",
    caption: "Feathered fronds drawn against open sky",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/Olive trees/olive trees-1.webp",
    alt: "Olive tree with a characterful trunk and silvery canopy",
    title: "Silver & Shade",
    caption: "An olive tree — patience, trunk and quiet canopy",
    category: "Landscapes & Estates",
    ratio: "tall",
  },
  {
    src: "/Olive trees/olive trees-2.webp",
    alt: "Olive tree foliage with silvery-green leaves",
    title: "Courtyard Calm",
    caption: "Silvery leaves that soften every entrance",
    category: "Landscapes & Estates",
    ratio: "tall",
  },
  {
    src: "/Phoenix Dactylifera/Phoenix Dactylifera-1.webp",
    alt: "Phoenix dactylifera date palm with a textured trunk",
    title: "The Date Palm",
    caption: "Phoenix dactylifera — the tree of the region",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/Phoenix Dactylifera/Phoenix Dactylifera-2.webp",
    alt: "Close view of the Phoenix dactylifera date palm trunk",
    title: "Trunk Character",
    caption: "Diamond patterns written by old frond bases",
    category: "Nursery & Craft",
    ratio: "tall",
  },
  {
    src: "/Spanish Washington Palm Tree/Spanish Washington Palm Trees-1.webp",
    alt: "Spanish Washington palm tree with a tall clean trunk",
    title: "Spanish Washington",
    caption: "A stately trunk crowned with deep green",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/Spanish Washington Palm Tree/Spanish Washington Palm Trees-2.webp",
    alt: "Spanish Washington palm crown in sunlight",
    title: "Crown in the Sun",
    caption: "Fronds catching the midday light",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/Wax Palm Tree/waz palm-1.webp",
    alt: "Wax palm tree with an upright silhouette",
    title: "Wax Palm Silhouette",
    caption: "Upright and composed — the wax palm's clean line",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/Wax Palm Tree/wax palm-2.webp",
    alt: "Wax palm tree crown and fronds detail",
    title: "Composed Lines",
    caption: "A crown that gives gardens their architectural backbone",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/Bismarck Palm/Bismarck Palm-1.webp",
    alt: "Bismarck palm tree with silver-blue fan fronds",
    title: "Silver-Blue Fan",
    caption: "The Bismarck palm — broad, stiff and unmistakable",
    category: "Landscapes & Estates",
    ratio: "tall",
  },
  {
    src: "/Bismarck Palm/Bismarck Palm-2.webp",
    alt: "Close view of Bismarck palm silver-blue fronds",
    title: "Fronds in Full Fan",
    caption: "Silver-blue fronds that anchor any focal point",
    category: "Palms & Groves",
    ratio: "tall",
  },
];
