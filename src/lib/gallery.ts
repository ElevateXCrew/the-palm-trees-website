/* ------------------------------------------------------------------ */
/*  Gallery — curated photography with categories for filtering.       */
/*  Items reuse the shared image pool so the client can swap files.    */
/* ------------------------------------------------------------------ */

export type GalleryCategory =
  | "Palms & Groves"
  | "Harvest & Fruit"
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
  "Harvest & Fruit",
  "Landscapes & Estates",
  "Nursery & Craft",
];

export const GALLERY: GalleryItem[] = [
  {
    src: "/images/palm-grove-wide.webp",
    alt: "Date palm grove at golden sunrise with warm light filtering through tall trunks",
    title: "Golden Hour Grove",
    caption: "Sunrise light through the tall trunks of the home grove",
    category: "Palms & Groves",
    ratio: "wide",
  },
  {
    src: "/images/medjool-palm.webp",
    alt: "Majestic Medjool date palm with a thick trunk and deep-green crown",
    title: "The Medjool Presence",
    caption: "A royal specimen at rest in the evening garden",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/images/dates-yellow.jpg",
    alt: "Clusters of golden dates hanging beneath palm fronds",
    title: "Golden Clusters",
    caption: "Fruit forming beneath the crown in early summer",
    category: "Harvest & Fruit",
    ratio: "square",
  },
  {
    src: "/images/palm-trunk-texture.webp",
    alt: "Close-up of date palm trunk bark with diamond-patterned frond bases",
    title: "Diamond Grain",
    caption: "The signature texture of a retired frond base",
    category: "Nursery & Craft",
    ratio: "tall",
  },
  {
    src: "/images/villa-garden.jpg",
    alt: "Mature date palm beside a private villa pool",
    title: "Private Retreat",
    caption: "A mature specimen anchoring a villa poolside",
    category: "Landscapes & Estates",
    ratio: "square",
  },
  {
    src: "/images/desert-oasis.webp",
    alt: "Desert oasis with date palm grove reflected in still water at dusk",
    title: "Still Water Grove",
    caption: "An oasis at dusk — the palm's oldest portrait",
    category: "Palms & Groves",
    ratio: "wide",
  },
  {
    src: "/images/plantation-rows.jpg",
    alt: "Rows of cultivated date palm trees at a plantation",
    title: "The Rows",
    caption: "Rhythm and order in the plantation lines",
    category: "Nursery & Craft",
    ratio: "wide",
  },
  {
    src: "/images/date-harvest-hands.webp",
    alt: "Cupped hands holding freshly harvested golden dates above a woven basket",
    title: "First of the Season",
    caption: "The harvest, gathered by hand",
    category: "Harvest & Fruit",
    ratio: "tall",
  },
  {
    src: "/images/villa-pool.jpg",
    alt: "Resort-style pool terrace framed by date palms",
    title: "Terrace Company",
    caption: "Resort-grade atmosphere beside still water",
    category: "Landscapes & Estates",
    ratio: "wide",
  },
  {
    src: "/images/palm-silhouette-sunset.webp",
    alt: "Date palm silhouettes against a glowing orange and gold sunset sky",
    title: "Evening Calligraphy",
    caption: "Crowns drawn against the sunset",
    category: "Palms & Groves",
    ratio: "wide",
  },
  {
    src: "/images/nursery-avenue.jpg",
    alt: "Potted young palms lining a bright nursery avenue",
    title: "Young Avenues",
    caption: "The next generation, lined and waiting",
    category: "Nursery & Craft",
    ratio: "square",
  },
  {
    src: "/images/garden-event.jpg",
    alt: "Elegant garden gathering beneath date palm canopies",
    title: "Evenings Beneath",
    caption: "Canopies that host a thousand evenings",
    category: "Landscapes & Estates",
    ratio: "square",
  },
  {
    src: "/images/deglet-noor-palm.webp",
    alt: "Elegant slender Deglet Noor date palm with golden date clusters",
    title: "Light in the Fruit",
    caption: "The famed translucence of the Queen of Dates",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/images/dates-red.jpg",
    alt: "Vivid red date clusters glowing against the sky",
    title: "Harvest Glow",
    caption: "Heavy with the promise of summer",
    category: "Harvest & Fruit",
    ratio: "square",
  },
  {
    src: "/images/seedling-pots.webp",
    alt: "Young date palm seedlings in nursery pots arranged in rows",
    title: "First Light",
    caption: "Seedlings at the very beginning of the story",
    category: "Nursery & Craft",
    ratio: "square",
  },
  {
    src: "/images/park-walk.jpg",
    alt: "Landscaped park walkway lined with date palms",
    title: "The Promenade",
    caption: "A public walk given its Dubai character",
    category: "Landscapes & Estates",
    ratio: "wide",
  },
];
