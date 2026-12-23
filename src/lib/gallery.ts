/* ------------------------------------------------------------------ */
/*  Gallery — curated photography; category tags appear on cards.      */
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
    src: "/Coconut Palm Plant/Coconut palm plant-1.webp",
    alt: "Coconut palm tree with arching fronds",
    title: "Tropical Presence",
    caption: "A coconut palm bringing movement to the landscape",
    category: "Landscapes & Estates",
    ratio: "tall",
  },
  {
    src: "/Coconut Palm Plant/Coconut palm plant-2.webp",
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
    src: "/Wax Palm Tree/wax palm-1.webp",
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
  {
    src: "/gallery/gallery-01.webp",
    alt: "Row of mature fan palms rising above green groundcover",
    title: "Fan Palm Avenue",
    caption: "Mature fan palms holding a green line against the sky",
    category: "Landscapes & Estates",
    ratio: "tall",
  },
  {
    src: "/gallery/gallery-02.webp",
    alt: "Young fan palms lined up in nursery pots on sand",
    title: "Nursery Rows",
    caption: "The next generation, potted and waiting",
    category: "Nursery & Craft",
    ratio: "tall",
  },
  {
    src: "/gallery/gallery-04.webp",
    alt: "Neat rows of date palms in a cultivated grove",
    title: "Grove Lines",
    caption: "Rhythm and order in the grove rows",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/gallery/gallery-05.webp",
    alt: "Date palm crown of fronds against a clear blue sky",
    title: "Crown Against Blue",
    caption: "Fronds drawn against the desert sky",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/gallery/gallery-06.webp",
    alt: "Date palm planted beside a paved garden edge",
    title: "Garden Ready",
    caption: "A specimen at home beside the paving",
    category: "Landscapes & Estates",
    ratio: "tall",
  },
  {
    src: "/gallery/gallery-07.webp",
    alt: "Close view of a Bismarck palm with silver-blue crown",
    title: "Silver Fan",
    caption: "The Bismarck's silver-blue crown in full display",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/gallery/gallery-08.webp",
    alt: "Line of fan palms above a bed of low green planting",
    title: "The Green Line",
    caption: "Fan palms over a tapestry of groundcover",
    category: "Landscapes & Estates",
    ratio: "tall",
  },
  {
    src: "/gallery/gallery-09.webp",
    alt: "Young date palm growing in a nursery bag",
    title: "Young Date",
    caption: "A date palm in its earliest nursery days",
    category: "Nursery & Craft",
    ratio: "tall",
  },
  {
    src: "/gallery/gallery-10.webp",
    alt: "Date palm fronds spreading against blue sky",
    title: "Frond Canopy",
    caption: "The crown opening to the light",
    category: "Palms & Groves",
    ratio: "tall",
  },
  {
    src: "/gallery/gallery-11.webp",
    alt: "Wide view of date palm rows in a working grove",
    title: "Rows of Abundance",
    caption: "A grove measured in rows and seasons",
    category: "Palms & Groves",
    ratio: "square",
  },
  {
    src: "/gallery/gallery-12.webp",
    alt: "Date palm being lifted from the ground with an excavator",
    title: "Lifting Day",
    caption: "Careful hands and machines — every specimen moved with intent",
    category: "Nursery & Craft",
    ratio: "tall",
  },
  {
    src: "/gallery/gallery-13.webp",
    alt: "Rows of young date palm seedlings in pots at an exhibition",
    title: "First Seedlings",
    caption: "Where every great palm begins — in a small black pot",
    category: "Nursery & Craft",
    ratio: "tall",
  },
  {
    src: "/gallery/gallery-14.webp",
    alt: "Row of palm trunks supported by yellow guide strings",
    title: "Staked to Grow",
    caption: "Straight and supported while they establish",
    category: "Nursery & Craft",
    ratio: "tall",
  },
  {
    src: "/gallery/gallery-15.webp",
    alt: "Dry date palm trunk pedestals topped with glass display cases at an exhibition",
    title: "Trunk Pedestals",
    caption: "Dry date palm trunks reimagined as display plinths",
    category: "Nursery & Craft",
    ratio: "wide",
  },
  {
    src: "/gallery/gallery-16.webp",
    alt: "Dry date palm trunk columns supporting glass display cases indoors",
    title: "Crafted Displays",
    caption: "Palm-trunk plinths carrying glass cases for an event setting",
    category: "Nursery & Craft",
    ratio: "tall",
  },
];
