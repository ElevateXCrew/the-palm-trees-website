/* ------------------------------------------------------------------ */
/*  Product detail content — every product page is rendered from this  */
/*  data by the single template `page-product-detail.tsx`.             */
/*  Entries are keyed by slug and deep-link at #/products/<slug>.      */
/* ------------------------------------------------------------------ */

import { IMAGES } from "./site";

export type DetailIcon =
  | "house"
  | "building"
  | "landmark"
  | "flower"
  | "trees"
  | "mapPin"
  | "leaf"
  | "truck"
  | "hammer"
  | "droplets"
  | "shovel"
  | "scissors"
  | "bug"
  | "sprout";

export interface DetailCallout {
  label: string;
  text: string;
}

export interface DetailItem {
  icon: DetailIcon;
  title: string;
  text: string;
}

export interface DetailPair {
  label: string;
  value: string;
}

export type ProductDetailSection =
  | {
      kind: "prose";
      eyebrow: string;
      title: string;
      accent: string;
      description?: string;
      paragraphs?: string[];
      callout?: DetailCallout;
    }
  | {
      kind: "image";
      src: string;
      alt: string;
      caption?: string;
      images?: { src: string; alt: string }[];
      wide?: boolean;
      columns?: number;
    }
  | {
      kind: "pairs";
      eyebrow: string;
      title: string;
      accent: string;
      description?: string;
      items: DetailPair[];
    }
  | {
      kind: "cards";
      eyebrow: string;
      title: string;
      accent: string;
      description?: string;
      items: DetailItem[];
    }
  | {
      kind: "checklist";
      eyebrow: string;
      title: string;
      accent: string;
      description?: string;
      paragraphs?: string[];
      items: string[];
      actions?: { label: string; href: string }[];
    }
  | {
      kind: "table";
      eyebrow: string;
      title: string;
      accent: string;
      description?: string;
      columns: string[];
      rows: string[][];
      emphasis?: "last" | "none";
      footnote?: string;
    }
  | {
      kind: "pricing";
      eyebrow: string;
      title: string;
      accent: string;
      description?: string;
      rows: { height: string; price: string }[];
    }
  | {
      kind: "quote";
      title: string;
      accent: string;
      text: string;
      whatsappText: string;
    }
  | { kind: "closing"; text: string };

export interface ProductDetail {
  slug: string;
  name: string;
  hero: {
    eyebrow: string;
    headline: string;
    accent: string;
    description: string;
    image: { src: string; alt: string };
  };
  buyBox: {
    badge: string;
    price: string;
    specs: { label: string; value: string; highlight?: boolean }[];
    gallery: { src: string; alt: string }[];
  };
  sections: ProductDetailSection[];
}

const pakistaniWashingtonDetail: ProductDetail = {
  slug: "pakistani-washington",
  name: "Pakistani Washington Palm",
  hero: {
    eyebrow: "Pakistani Washington",
    headline: "Pakistani Washington palms,",
    accent: "strength & beauty.",
    description:
      "The Pakistani Washington palm is a tall, elegant palm known for its rapid growth, sturdy trunk and iconic fan-shaped leaves — a member of the Arecaceae family that thrives in warm climates and adds a majestic touch to any landscape. Price from 450 AED (1 m trunk height) through 3,600 AED.",
    image: {
      src: "/Pakistani-Washington-Palm.webp",
      alt: "Pakistani Washington palm trees",
    },
  },
  buyBox: {
    badge: "Strength & Beauty",
    price: "From 450 AED",
    specs: [
      { label: "Trunk Height", value: "1 m – 8 m" },
      { label: "Price Range", value: "450 – 3,600 AED" },
      { label: "Stock", value: "In Stock", highlight: true },
    ],
    gallery: [
      {
        src: "/Pakistani-Washington-Palm.webp",
        alt: "Pakistani Washington palm trees",
      },
      {
        src: "/Pakistani Washington Palm/Pakistani Washington Palm-1.webp",
        alt: "Pakistani Washington palm tree, nursery specimen",
      },
      {
        src: "/Pakistani Washington Palm/Pakistani Washington Palm-2.webp",
        alt: "Pakistani Washington palm tree, close view",
      },
    ],
  },
  sections: [
    {
      kind: "prose",
      eyebrow: "About This Palm",
      title: "A symbol of strength & beauty.",
      accent: "strength & beauty",
      description:
        "The Pakistani Washington palm is a tall, elegant palm tree known for its rapid growth, sturdy trunk and iconic fan-shaped leaves. A member of the Arecaceae family, it thrives in warm climates and adds a majestic touch to any landscape.",
    },
    {
      kind: "image",
      src: "/Pakistani-Washington-Palm.webp",
      alt: "Pakistani Washington palm trees",
      caption: "Pakistani Washington Palm Trees",
      images: [
        {
          src: "/Pakistani Washington Palm/Pakistani Washington Palm-1.webp",
          alt: "Pakistani Washington palm tree, nursery specimen",
        },
        {
          src: "/Pakistani Washington Palm/Pakistani Washington Palm-2.webp",
          alt: "Pakistani Washington palm tree, close view",
        },
      ],
    },
    {
      kind: "pairs",
      eyebrow: "Key Points",
      title: "What defines the Pakistani Washington.",
      accent: "Pakistani Washington",
      items: [
        { label: "Height", value: "Grows up to 100 feet tall" },
        {
          label: "Growth Rate",
          value: "Fast, adding 3–4 feet per year",
        },
        {
          label: "Foliage",
          value: "Large, fan-like, deep green leaves",
        },
        {
          label: "Trunk",
          value: "Slender, textured, slightly swollen at the base",
        },
        {
          label: "Climate",
          value: "Ideal for warm, arid and tropical regions",
        },
        {
          label: "Drought Resistance",
          value: "Requires minimal water once mature",
        },
        {
          label: "Wind & Salt Tolerance",
          value: "Suited to coastal and urban environments",
        },
      ],
    },
    {
      kind: "pricing",
      eyebrow: "Price List",
      title: "Pakistani Washington palm price by trunk height.",
      accent: "trunk height",
      description:
        "Select a trunk height to see its price, then request a quotation on WhatsApp — every tree is delivered and installed by our team.",
      rows: [
        { height: "1 m", price: "450 AED" },
        { height: "2 m", price: "900 AED" },
        { height: "3 m", price: "1,350 AED" },
        { height: "4 m", price: "1,800 AED" },
        { height: "5 m", price: "2,250 AED" },
        { height: "6 m", price: "2,700 AED" },
        { height: "7 m", price: "3,150 AED" },
        { height: "8 m", price: "3,600 AED" },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Best For",
      title: "Where it works best.",
      accent: "works best",
      description:
        "Bold silhouettes that suit public realms, private gardens and hospitality landscapes alike.",
      items: [
        {
          icon: "landmark",
          title: "Parks & Commercial Landscapes",
          text: "Statement planting along parks and public realms.",
        },
        {
          icon: "house",
          title: "Home Gardens & Farms",
          text: "A rapid-growing feature for gardens and farms.",
        },
        {
          icon: "building",
          title: "Commercial Landscapes & Resorts",
          text: "Resort and property landscapes with impact.",
        },
        {
          icon: "sprout",
          title: "Sustainable & Desert Farming",
          text: "Drought-tolerant planting in arid conditions.",
        },
        {
          icon: "trees",
          title: "Resorts & Hotels",
          text: "Majestic presence around hospitality settings.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Maintenance Tips",
      title: "Care that keeps it thriving.",
      accent: "keeps it thriving",
      description:
        "Simple routines for healthy growth and a structured appearance after planting.",
      items: [
        {
          icon: "droplets",
          title: "Watering",
          text: "2–3 times a week, adjusted for climate and soil moisture.",
        },
        {
          icon: "leaf",
          title: "Full Sun",
          text: "Full sun exposure for optimum growth and lush green fronds.",
        },
        {
          icon: "shovel",
          title: "Soil",
          text: "Well-draining soil to avoid root rot and promote strong roots.",
        },
        {
          icon: "scissors",
          title: "Pruning",
          text: "Trim damaged or drooping fronds to maintain a structured appearance.",
        },
        {
          icon: "bug",
          title: "Winter Protection",
          text: "Protect from extreme cold with insulation or covering during winter.",
        },
        {
          icon: "sprout",
          title: "Fertilising",
          text: "Seasonal fertiliser to support vibrant foliage and steady growth.",
        },
      ],
    },
    {
      kind: "quote",
      title: "Request a WhatsApp quotation.",
      accent: "quotation",
      text: "Send your required trunk height, quantity and project location for a current quotation — prices range from 450 AED to 3,600 AED depending on size.",
      whatsappText:
        "Hello The Palm Trees, I would like a quotation for Pakistani Washington palm trees. My required trunk height, quantity and project location are:",
    },
    {
      kind: "closing",
      text: "Trunk height customisation options are available to suit your landscaping needs — contact our team to confirm current stock, sizes, delivery and installation.",
    },
  ],
};

const coconutPalmDetail: ProductDetail = {
  slug: "coconut-palm",
  name: "Coconut Palm Tree",
  hero: {
    eyebrow: "Coconut Palm",
    headline: "Coconut palms,",
    accent: "tropical shade.",
    description:
      "The coconut palm is the signature tree of warm coastlines — a slender, arching palm that brings instant tropical character to villas, resorts and gardens. Price from 1,600 AED (1 m trunk height) through 6,400 AED, with 1 M, 2 M, 3 M and 4 M trunk heights available.",
    image: {
      src: "/coconut palm tree/coconut palm tree.webp",
      alt: "Coconut palm tree",
    },
  },
  buyBox: {
    badge: "Tropical Shade",
    price: "From 1,600 AED",
    specs: [
      { label: "Trunk Height", value: "1 M – 4 M" },
      { label: "Price Range", value: "1,600 – 6,400 AED" },
      { label: "Stock", value: "In Stock", highlight: true },
    ],
    gallery: [
      { src: "/coconut palm tree/coconut palm tree.webp", alt: "Coconut palm tree" },
      {
        src: "/coconut palm tree/coconut palm tree-1.webp",
        alt: "Coconut palm tree, full view",
      },
      {
        src: "/coconut palm tree/coconut palm tree-2.webp",
        alt: "Coconut palm tree, fronds detail",
      },
    ],
  },
  sections: [
    {
      kind: "prose",
      eyebrow: "About This Palm",
      title: "The tropical icon, grown for UAE landscapes.",
      accent: "tropical icon",
      description:
        "Recognisable by its tall, curved trunk and sweeping crown of feathered fronds, the coconut palm thrives in warm, sunny climates. It softens architecture, frames pools and entrances, and gives any landscape an instant holiday character — while our team handles sourcing, delivery and planting.",
    },
    {
      kind: "image",
      src: "/coconut palm tree/coconut palm tree.webp",
      alt: "Coconut palm tree",
      caption: "Coconut Palm Tree",
      images: [
        {
          src: "/coconut palm tree/coconut palm tree-1.webp",
          alt: "Coconut palm tree, full view",
        },
        {
          src: "/coconut palm tree/coconut palm tree-2.webp",
          alt: "Coconut palm tree, fronds detail",
        },
      ],
    },
    {
      kind: "pairs",
      eyebrow: "Key Points",
      title: "What defines the coconut palm.",
      accent: "coconut palm",
      items: [
        {
          label: "Height",
          value: "Supplied at 1 M, 2 M, 3 M and 4 M trunk heights",
        },
        {
          label: "Growth Rate",
          value: "Fast-growing with regular water and full sun",
        },
        {
          label: "Foliage",
          value: "Large, feathered, deep green fronds",
        },
        {
          label: "Trunk",
          value: "Slender, gracefully curved and ringed",
        },
        {
          label: "Climate",
          value: "Ideal for warm, tropical and coastal conditions",
        },
        {
          label: "Shade",
          value: "Broad crown that cools terraces, pools and play areas",
        },
        {
          label: "Best Placement",
          value: "Poolside, entrances, resorts and beachfront projects",
        },
      ],
    },
    {
      kind: "pricing",
      eyebrow: "Price List",
      title: "Coconut palm price by trunk height.",
      accent: "trunk height",
      description:
        "Select a trunk height to see its price, then request a quotation on WhatsApp — every tree is delivered and installed by our team.",
      rows: [
        { height: "1 m", price: "1,600 AED" },
        { height: "2 m", price: "3,200 AED" },
        { height: "3 m", price: "4,800 AED" },
        { height: "4 m", price: "6,400 AED" },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Best For",
      title: "Where it works best.",
      accent: "works best",
      description:
        "A relaxed, coastal silhouette that flatters both private and hospitality landscapes.",
      items: [
        {
          icon: "trees",
          title: "Resorts & Hotels",
          text: "Poolside and beachfront atmospheres guests remember.",
        },
        {
          icon: "house",
          title: "Home Gardens & Pools",
          text: "A tropical centerpiece for villas and garden pools.",
        },
        {
          icon: "building",
          title: "Commercial Landscapes",
          text: "Softens entrances, courtyards and mixed-use projects.",
        },
        {
          icon: "landmark",
          title: "Parks & Public Realm",
          text: "Generous shade along promenades and open spaces.",
        },
        {
          icon: "flower",
          title: "Events & Hospitality",
          text: "Instant backdrop for venues and outdoor events.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Maintenance Tips",
      title: "Care that keeps it thriving.",
      accent: "keeps it thriving",
      description:
        "Coconut palms reward simple, consistent routines once planted.",
      items: [
        {
          icon: "droplets",
          title: "Watering",
          text: "Regular, deep watering — let the topsoil dry between sessions.",
        },
        {
          icon: "leaf",
          title: "Full Sun",
          text: "Full sun exposure for strong growth and dense fronds.",
        },
        {
          icon: "shovel",
          title: "Soil",
          text: "Well-draining soil enriched with organic matter at planting.",
        },
        {
          icon: "scissors",
          title: "Pruning",
          text: "Remove yellowed or damaged fronds to keep the crown tidy.",
        },
        {
          icon: "bug",
          title: "Cold Protection",
          text: "Shield from cold snaps with covering during winter months.",
        },
        {
          icon: "sprout",
          title: "Fertilising",
          text: "Seasonal palm fertiliser for steady growth and green fronds.",
        },
      ],
    },
    {
      kind: "quote",
      title: "Request a WhatsApp quotation.",
      accent: "quotation",
      text: "Send your required trunk height, quantity and project location for a current quotation — prices range from 1,600 AED to 6,400 AED depending on size.",
      whatsappText:
        "Hello The Palm Trees, I would like a quotation for coconut palm trees. My required trunk height, quantity and project location are:",
    },
    {
      kind: "closing",
      text: "Trunk heights of 1 M, 2 M, 3 M and 4 M are available — contact our team to confirm current stock, sizes, delivery and installation.",
    },
  ],
};

const oliveTreeDetail: ProductDetail = {
  slug: "olive-tree",
  name: "Olive Tree",
  hero: {
    eyebrow: "Olive Tree",
    headline: "Olive trees,",
    accent: "enduring grace.",
    description:
      "The olive tree is a Mediterranean classic — silvery foliage, a sculptural trunk and a calm, timeless presence that matures beautifully in UAE landscapes. A single, generous specimen at 9,500 AED, delivered and installed by our team.",
    image: {
      src: "/Olive-Tree.webp",
      alt: "Olive tree",
    },
  },
  buyBox: {
    badge: "Mediterranean Heritage",
    price: "9,500 AED",
    specs: [
      { label: "Type", value: "Feature Tree" },
      { label: "Price", value: "9,500 AED" },
      { label: "Stock", value: "In Stock", highlight: true },
    ],
    gallery: [
      { src: "/Olive-Tree.webp", alt: "Olive tree" },
      {
        src: "/Olive trees/olive trees-1.webp",
        alt: "Olive tree, full view",
      },
      {
        src: "/Olive trees/olive trees-2.webp",
        alt: "Olive tree, silvery canopy",
      },
    ],
  },
  sections: [
    {
      kind: "prose",
      eyebrow: "About This Tree",
      title: "A living symbol of peace & patience.",
      accent: "peace & patience",
      description:
        "Olive trees are grown for their silvery-green canopy, characterful trunks and remarkable longevity. Drought-tolerant once established and easy to shape, they bring a Mediterranean calm to courtyards, entrances and garden rooms — equally at home beside palms as they are on their own.",
    },
    {
      kind: "image",
      src: "/Olive-Tree.webp",
      alt: "Olive tree",
      caption: "Olive Tree",
      images: [
        {
          src: "/Olive trees/olive trees-1.webp",
          alt: "Olive tree, full view",
        },
        {
          src: "/Olive trees/olive trees-2.webp",
          alt: "Olive tree, silvery canopy",
        },
      ],
    },
    {
      kind: "pairs",
      eyebrow: "Key Points",
      title: "What defines the olive tree.",
      accent: "olive tree",
      items: [
        {
          label: "Foliage",
          value: "Silvery-green, narrow leaves through the year",
        },
        {
          label: "Trunk",
          value: "Sculptural, textured, gains character with age",
        },
        {
          label: "Growth Habit",
          value: "Compact, rounded canopy that responds well to pruning",
        },
        {
          label: "Climate",
          value: "Thrives in warm, sunny Mediterranean-style conditions",
        },
        {
          label: "Drought Resistance",
          value: "Very low water needs once established",
        },
        {
          label: "Longevity",
          value: "A long-lived tree that matures into a legacy piece",
        },
        {
          label: "Best Placement",
          value: "Courtyards, entrances, terraces and feature planting",
        },
      ],
    },
    {
      kind: "pairs",
      eyebrow: "Price",
      title: "Olive tree price.",
      accent: "price",
      description:
        "A single specification for this specimen — contact our team for current stock, size details and a delivery quotation.",
      items: [
        { label: "Price", value: "9,500 AED" },
        {
          label: "Includes",
          value: "Sourcing, delivery and professional planting",
        },
        {
          label: "Customisation",
          value: "Placement and aftercare guidance for your site",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Best For",
      title: "Where it works best.",
      accent: "works best",
      description:
        "A single statement tree that anchors a space without overwhelming it.",
      items: [
        {
          icon: "house",
          title: "Home Gardens & Courtyards",
          text: "A focal point for private gardens and shaded courtyards.",
        },
        {
          icon: "mapPin",
          title: "Villa Entrances",
          text: "Welcomes guests with calm, sculptural presence.",
        },
        {
          icon: "building",
          title: "Commercial Landscapes",
          text: "Timeless greenery for offices, cafés and retail.",
        },
        {
          icon: "trees",
          title: "Resorts & Hotels",
          text: "Mediterranean character around pools and terraces.",
        },
        {
          icon: "flower",
          title: "Events & Hospitality",
          text: "An elegant backdrop for outdoor venues and dining.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Maintenance Tips",
      title: "Care that keeps it thriving.",
      accent: "keeps it thriving",
      description:
        "Olive trees are forgiving — simple routines keep them healthy and handsome.",
      items: [
        {
          icon: "droplets",
          title: "Watering",
          text: "Deep but infrequent once established — avoid waterlogging.",
        },
        {
          icon: "leaf",
          title: "Full Sun",
          text: "Full sun for dense foliage and a strong, compact canopy.",
        },
        {
          icon: "shovel",
          title: "Soil",
          text: "Well-draining soil; olive trees hate sitting in wet roots.",
        },
        {
          icon: "scissors",
          title: "Pruning",
          text: "Light annual shaping to open the canopy and keep form.",
        },
        {
          icon: "bug",
          title: "Protection",
          text: "Shelter young trees from harsh cold snaps in winter.",
        },
        {
          icon: "sprout",
          title: "Fertilising",
          text: "Balanced feeding in spring to support steady growth.",
        },
      ],
    },
    {
      kind: "quote",
      title: "Request a WhatsApp quotation.",
      accent: "quotation",
      text: "Send your quantity and project location for a current quotation — this olive tree specimen is priced at 9,500 AED.",
      whatsappText:
        "Hello The Palm Trees, I would like a quotation for the olive tree (9,500 AED). My quantity and project location are:",
    },
    {
      kind: "closing",
      text: "Every olive tree is sourced, delivered and installed to one standard — contact our team to confirm current stock, size, delivery and planting.",
    },
  ],
};

/* Second coconut listing — separate catalogue entry with its own pricing. */
const coconutPalmDetail2: ProductDetail = {
  ...coconutPalmDetail,
  slug: "coconut-palm-2",
  name: "Coconut Palm Plant",
  hero: {
    ...coconutPalmDetail.hero,
    description:
      "The coconut palm is the signature tree of warm coastlines — a slender, arching palm that brings instant tropical character to villas, resorts and gardens. Price from 250 AED (1 m trunk height) through 880 AED, with 1 M, 2 M, 3 M and 4 M trunk heights available.",
  },
  buyBox: {
    ...coconutPalmDetail.buyBox,
    price: "From 250 AED",
    specs: [
      { label: "Trunk Height", value: "1 M – 4 M" },
      { label: "Price Range", value: "250 – 880 AED" },
      { label: "Stock", value: "In Stock", highlight: true },
    ],
    gallery: [
      { src: "/Coconut-Palm-Tree.webp", alt: "Coconut palm tree" },
      {
        src: "/Coconut Palm Plant/Coconut palm plant-1.webp",
        alt: "Coconut palm plant, full view",
      },
      {
        src: "/Coconut Palm Plant/Coconut palm plant-2.webp",
        alt: "Coconut palm plant, fronds detail",
      },
    ],
  },
  sections: coconutPalmDetail.sections.map((section) => {
    if (section.kind === "pricing") {
      return {
        ...section,
        rows: [
          { height: "1 m", price: "250 AED" },
          { height: "2 m", price: "399 AED" },
          { height: "3 m", price: "650 AED" },
          { height: "4 m", price: "880 AED" },
        ],
      };
    }
    if (section.kind === "quote") {
      return {
        ...section,
        text: "Send your required trunk height, quantity and project location for a current quotation — prices range from 250 AED to 880 AED depending on size.",
      };
    }
    if (section.kind === "image") {
      return {
        ...section,
        src: "/Coconut-Palm-Tree.webp",
        images: [
          {
            src: "/Coconut Palm Plant/Coconut palm plant-1.webp",
            alt: "Coconut palm plant, full view",
          },
          {
            src: "/Coconut Palm Plant/Coconut palm plant-2.webp",
            alt: "Coconut palm plant, fronds detail",
          },
        ],
      };
    }
    return section;
  }),
};

const datePalmDetail: ProductDetail = {
  slug: "date-palm",
  name: "Date Palm Tree",
  hero: {
    eyebrow: "Date Palm",
    headline: "Date palms,",
    accent: "timeless abundance.",
    description:
      "Phoenix dactylifera, commonly known as the date palm, is a flowering palm of the Arecaceae family grown for its sweet, edible fruit. A timeless symbol of abundance for UAE landscapes — price from 650 AED (1 m trunk height) through 2,200 AED.",
    image: {
      src: "/Phoenix-Dactylifera.webp",
      alt: "Phoenix dactylifera date palm tree",
    },
  },
  buyBox: {
    badge: "Timeless Abundance",
    price: "From 650 AED",
    specs: [
      { label: "Trunk Height", value: "1 m – 8 m" },
      { label: "Price Range", value: "650 – 2,200 AED" },
      { label: "Stock", value: "In Stock", highlight: true },
    ],
    gallery: [
      {
        src: "/Phoenix-Dactylifera.webp",
        alt: "Phoenix dactylifera date palm tree",
      },
      {
        src: "/Phoenix Dactylifera/Phoenix Dactylifera-1.webp",
        alt: "Phoenix dactylifera date palm, full view",
      },
      {
        src: "/Phoenix Dactylifera/Phoenix Dactylifera-2.webp",
        alt: "Phoenix dactylifera date palm, trunk detail",
      },
      {
        src: "/Phoenix Dactylifera/Phoenix Dactylifera-3.webp",
        alt: "Phoenix dactylifera date palm, additional view",
      },
    ],
  },
  sections: [
    {
      kind: "prose",
      eyebrow: "About This Palm",
      title: "A timeless symbol of abundance.",
      accent: "timeless symbol",
      description:
        "Phoenix dactylifera, commonly known as the date palm, is a flowering palm tree from the Arecaceae family, grown for its sweet, edible fruit called dates. With a thick textured trunk and a crown of long, feathery fronds, it carries the heritage of the region into every garden, farm and public landscape.",
    },
    {
      kind: "image",
      src: "/Phoenix-Dactylifera.webp",
      alt: "Phoenix dactylifera date palm tree",
      caption: "Date Palm Tree",
      wide: true,
      columns: 4,
      images: [
        {
          src: "/Phoenix Dactylifera/Phoenix Dactylifera-1.webp",
          alt: "Phoenix dactylifera date palm, full view",
        },
        {
          src: "/Phoenix Dactylifera/Phoenix Dactylifera-2.webp",
          alt: "Phoenix dactylifera date palm, trunk detail",
        },
        {
          src: "/Phoenix Dactylifera/Phoenix Dactylifera-3.webp",
          alt: "Phoenix dactylifera date palm, additional view",
        },
      ],
    },
    {
      kind: "pairs",
      eyebrow: "Key Points",
      title: "What defines the date palm.",
      accent: "date palm",
      items: [
        { label: "Height", value: "Grows up to 75 feet tall" },
        {
          label: "Growth Rate",
          value: "Moderate, reaching 1–2 feet per year",
        },
        {
          label: "Foliage",
          value: "Long, feathery, blue-green pinnate leaves",
        },
        {
          label: "Trunk",
          value: "Thick, textured, covered in diamond-shaped leaf scars",
        },
        {
          label: "Climate",
          value: "Thrives in hot, arid and semi-tropical climates",
        },
        {
          label: "Drought Resistance",
          value: "Requires minimal water once established",
        },
        {
          label: "Fruit Production",
          value: "Produces delicious, nutrient-rich dates",
        },
      ],
    },
    {
      kind: "pricing",
      eyebrow: "Price List",
      title: "Date palm price by trunk height.",
      accent: "trunk height",
      description:
        "Select a trunk height to see its price, then request a quotation on WhatsApp — every tree is delivered and installed by our team.",
      rows: [
        { height: "1 m", price: "650 AED" },
        { height: "2 m", price: "850 AED" },
        { height: "3 m", price: "1,100 AED" },
        { height: "4 m", price: "1,400 AED" },
        { height: "5 m", price: "1,600 AED" },
        { height: "6 m", price: "1,700 AED" },
        { height: "7 m", price: "1,900 AED" },
        { height: "8 m", price: "2,200 AED" },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Best For",
      title: "Where it works best.",
      accent: "works best",
      description:
        "Heritage character that suits public realms, private gardens and productive landscapes alike.",
      items: [
        {
          icon: "landmark",
          title: "Parks & Commercial Landscapes",
          text: "Classic avenues and shade along public spaces.",
        },
        {
          icon: "house",
          title: "Home Gardens & Farms",
          text: "A productive, heritage tree for gardens and farms.",
        },
        {
          icon: "building",
          title: "Commercial Landscapes & Resorts",
          text: "Instant identity for resorts and mixed-use projects.",
        },
        {
          icon: "sprout",
          title: "Sustainable & Desert Farming",
          text: "Built for arid conditions with minimal water once established.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Maintenance Tips",
      title: "Care that keeps it thriving.",
      accent: "keeps it thriving",
      description:
        "Simple routines for healthy fronds, steady growth and good fruit production.",
      items: [
        {
          icon: "droplets",
          title: "Watering",
          text: "Water deeply twice a week, adjusted for soil dryness and climate.",
        },
        {
          icon: "leaf",
          title: "Full Sun",
          text: "Full sun exposure for optimal fruit production and healthy growth.",
        },
        {
          icon: "shovel",
          title: "Soil",
          text: "Well-draining, sandy soil to prevent water retention and root rot.",
        },
        {
          icon: "scissors",
          title: "Pruning",
          text: "Prune old or damaged fronds to encourage fresh, healthy foliage.",
        },
        {
          icon: "bug",
          title: "Pest & Disease Care",
          text: "Regular inspection and treatment to protect from pests and diseases.",
        },
        {
          icon: "sprout",
          title: "Fertilising",
          text: "Seasonal fertiliser to enhance fruit yield and maintain vibrant greenery.",
        },
      ],
    },
    {
      kind: "quote",
      title: "Request a WhatsApp quotation.",
      accent: "quotation",
      text: "Send your required trunk height, quantity and project location for a current quotation — prices range from 650 AED to 2,200 AED depending on size.",
      whatsappText:
        "Hello The Palm Trees, I would like a quotation for Phoenix dactylifera date palms. My required trunk height, quantity and project location are:",
    },
    {
      kind: "closing",
      text: "Trunk height customisation options are available to suit your landscaping needs — contact our team to confirm current stock, sizes, delivery and installation.",
    },
  ],
};

/* Date Palm — separate listing with its own imagery from public/Date-Palm. */
const datePalmDetail2: ProductDetail = {
  ...datePalmDetail,
  slug: "date-palm-2",
  name: "Date Palm",
  hero: {
    ...datePalmDetail.hero,
    description:
      "Phoenix dactylifera, commonly known as the date palm, is a flowering palm grown for its sweet, edible fruit and its timeless silhouette. Supplied at a3 m trunk height for3,000 AED — a symbol of abundance for UAE gardens, farms and public landscapes.",
    image: { src: "/Date-Palm/Date-Palm.webp", alt: "Date palm tree" },
  },
  buyBox: {
    ...datePalmDetail.buyBox,
    price: "3,000 AED",
    specs: [
      { label: "Trunk Height", value: "3 m" },
      { label: "Price", value: "3,000 AED" },
      { label: "Stock", value: "In Stock", highlight: true },
    ],
    gallery: [
      { src: "/Date-Palm/Date-Palm.webp", alt: "Date palm tree" },
      { src: "/Date-Palm/Date-Palm-1.webp", alt: "Date palm tree, full view" },
      { src: "/Date-Palm/Date-Palm-2.webp", alt: "Date palm tree, trunk detail" },
    ],
  },
  sections: datePalmDetail.sections.map((section) => {
    if (section.kind === "prose") {
      return {
        ...section,
        title: "A date palm, ready for its place.",
        accent: "ready for its place",
        description:
          "Recognisable by its thick, diamond-textured trunk and crown of long, feathered fronds, this is the classic date palm of the region — grown for its sweet fruit and its heritage. It anchors courtyards, avenues and public landscapes with instant character, and this specimen is supplied at a3 m trunk height, delivered and planted by our team.",
      };
    }
    if (section.kind === "pricing") {
      return {
        ...section,
        description:
          "This size is currently available at a fixed price — request a quotation on WhatsApp for quantity, delivery and planting.",
        rows: [{ height: "3 m", price: "3,000 AED" }],
      };
    }
    if (section.kind === "quote") {
      return {
        ...section,
        text: "Send your quantity and project location for a current quotation — the3 m trunk height is3,000 AED.",
      };
    }
    if (section.kind === "image") {
      return {
        ...section,
        src: "/Date-Palm/Date-Palm.webp",
        alt: "Date palm tree",
        caption: "Date Palm",
        wide: false,
        columns: 3,
        images: [
          { src: "/Date-Palm/Date-Palm-1.webp", alt: "Date palm tree, full view" },
          { src: "/Date-Palm/Date-Palm-2.webp", alt: "Date palm tree, trunk detail" },
        ],
      };
    }
    return section;
  }),
};

const spanishWashingtonDetail: ProductDetail = {
  slug: "spanish-washington",
  name: "Spanish Washington Palm Trees",
  hero: {
    eyebrow: "Spanish Washington",
    headline: "Spanish Washington palms,",
    accent: "elegant height.",
    description:
      "Washingtonia palms, commonly known as the Spanish Washington palm, are fast-growing palms admired for their tall, slender trunks and lush, fan-shaped green leaves — a popular choice for tropical and urban landscapes. Price from 750 AED (1 m trunk height) through 6,000 AED.",
    image: {
      src: "/Spanish-Washington-Palm-Trees.webp",
      alt: "Spanish Washington palm trees",
    },
  },
  buyBox: {
    badge: "Elegant Height",
    price: "From 750 AED",
    specs: [
      { label: "Trunk Height", value: "1 m – 8 m" },
      { label: "Price Range", value: "750 – 6,000 AED" },
      { label: "Stock", value: "In Stock", highlight: true },
    ],
    gallery: [
      {
        src: "/Spanish-Washington-Palm-Trees.webp",
        alt: "Spanish Washington palm trees",
      },
      {
        src: "/Spanish Washington Palm Tree/Spanish Washington Palm Trees-1.webp",
        alt: "Spanish Washington palm tree, full view",
      },
      {
        src: "/Spanish Washington Palm Tree/Spanish Washington Palm Trees-2.webp",
        alt: "Spanish Washington palm tree, fronds detail",
      },
    ],
  },
  sections: [
    {
      kind: "prose",
      eyebrow: "About This Palm",
      title: "Elevate your landscape with elegance.",
      accent: "elegance",
      description:
        "Washingtonia palm trees, commonly known as the Spanish Washington palm, are a fast-growing palm from the Arecaceae family. Admired for their tall, slender trunk and lush, fan-shaped green leaves, they are a popular choice for tropical and urban landscapes — bringing instant height and structure to any project.",
    },
    {
      kind: "image",
      src: "/Spanish-Washington-Palm-Trees.webp",
      alt: "Spanish Washington palm trees",
      caption: "Spanish Washington Palm Trees",
      images: [
        {
          src: "/Spanish Washington Palm Tree/Spanish Washington Palm Trees-1.webp",
          alt: "Spanish Washington palm tree, full view",
        },
        {
          src: "/Spanish Washington Palm Tree/Spanish Washington Palm Trees-2.webp",
          alt: "Spanish Washington palm tree, fronds detail",
        },
      ],
    },
    {
      kind: "pairs",
      eyebrow: "Key Points",
      title: "What defines the Spanish Washington.",
      accent: "Spanish Washington",
      items: [
        { label: "Height", value: "Can grow up to 100 feet tall" },
        {
          label: "Growth",
          value: "Fast, reaching 3–4 feet per year",
        },
        {
          label: "Foliage",
          value: "Large, fan-like, deep green leaves",
        },
        {
          label: "Trunk",
          value: "Smooth and slightly swollen at the base",
        },
        {
          label: "Climate",
          value: "Thrives in warm, dry and coastal environments",
        },
        {
          label: "Maintenance",
          value: "Easy to maintain with simple seasonal routines",
        },
      ],
    },
    {
      kind: "pricing",
      eyebrow: "Price List",
      title: "Spanish Washington palm price by trunk height.",
      accent: "trunk height",
      description:
        "Select a trunk height to see its price, then request a quotation on WhatsApp — every tree is delivered and installed by our team.",
      rows: [
        { height: "1 m", price: "750 AED" },
        { height: "2 m", price: "1,500 AED" },
        { height: "3 m", price: "2,250 AED" },
        { height: "4 m", price: "3,000 AED" },
        { height: "5 m", price: "3,750 AED" },
        { height: "6 m", price: "4,500 AED" },
        { height: "7 m", price: "5,250 AED" },
        { height: "8 m", price: "6,000 AED" },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Best For",
      title: "Where it works best.",
      accent: "works best",
      description:
        "Tall, clean silhouettes that suit public realms, private gardens and hospitality projects alike.",
      items: [
        {
          icon: "landmark",
          title: "Parks & Commercial Landscapes",
          text: "Slim, upright accents along parks and public spaces.",
        },
        {
          icon: "house",
          title: "Home Gardens & Farms",
          text: "Fast-growing greenery for gardens and farms.",
        },
        {
          icon: "building",
          title: "Commercial Landscapes & Resorts",
          text: "Tropical character for resorts and mixed-use projects.",
        },
        {
          icon: "sprout",
          title: "Sustainable & Desert Farming",
          text: "Suited to warm, dry and coastal environments.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Maintenance Tips",
      title: "Care that keeps it thriving.",
      accent: "keeps it thriving",
      description:
        "Simple routines for strong, upright growth and a clean, structured crown.",
      items: [
        {
          icon: "droplets",
          title: "Watering",
          text: "Water 2–3 times per week, ensuring deep root hydration.",
        },
        {
          icon: "leaf",
          title: "Full Sun",
          text: "Position in full sun exposure for strong, upright growth.",
        },
        {
          icon: "shovel",
          title: "Soil",
          text: "Well-draining soil to prevent water stagnation and root issues.",
        },
        {
          icon: "scissors",
          title: "Pruning",
          text: "Trim dried or damaged fronds for a clean, structured look.",
        },
        {
          icon: "bug",
          title: "Cold Protection",
          text: "Protect from cold temperatures with insulation during winter.",
        },
        {
          icon: "sprout",
          title: "Fertilising",
          text: "Seasonal fertilisers to boost lush, green foliage.",
        },
      ],
    },
    {
      kind: "quote",
      title: "Request a WhatsApp quotation.",
      accent: "quotation",
      text: "Send your required trunk height, quantity and project location for a current quotation — prices range from 750 AED to 6,000 AED depending on size.",
      whatsappText:
        "Hello The Palm Trees, I would like a quotation for Spanish Washington palm trees. My required trunk height, quantity and project location are:",
    },
    {
      kind: "closing",
      text: "Trunk height customisation options are available to suit your landscaping needs — contact our team to confirm current stock, sizes, delivery and installation.",
    },
  ],
};

const waxPalmDetail: ProductDetail = {
  slug: "wax-palm",
  name: "Wax Palm Tree",
  hero: {
    eyebrow: "Wax Palm",
    headline: "Wax palms,",
    accent: "architectural calm.",
    description:
      "The wax palm is a clean, architectural palm supplied at trunk heights from 1 M through 5 M — a composed silhouette for gardens, avenues and commercial landscapes. Price from 600 AED (1 M trunk height) through 3,000 AED.",
    image: {
      src: "/Wax-Palm-Tree.webp",
      alt: "Wax palm tree",
    },
  },
  buyBox: {
    badge: "Architectural Calm",
    price: "From 600 AED",
    specs: [
      { label: "Trunk Height", value: "1 M – 5 M" },
      { label: "Price Range", value: "600 – 3,000 AED" },
      { label: "Stock", value: "In Stock", highlight: true },
    ],
    gallery: [
      { src: "/Wax-Palm-Tree.webp", alt: "Wax palm tree" },
      { src: "/Wax Palm Tree/wax palm-1.webp", alt: "Wax palm tree, full view" },
      {
        src: "/Wax Palm Tree/wax palm-2.webp",
        alt: "Wax palm tree, fronds detail",
      },
    ],
  },
  sections: [
    {
      kind: "prose",
      eyebrow: "About This Palm",
      title: "A clean silhouette for composed landscapes.",
      accent: "clean silhouette",
      description:
        "The wax palm brings a calm, structured presence to any setting — an upright trunk crowned with green fronds that softens paved areas, frames entrances and gives gardens a composed, architectural backbone. Supplied across a wide range of trunk heights to suit every project scale.",
    },
    {
      kind: "image",
      src: "/Wax-Palm-Tree.webp",
      alt: "Wax palm tree",
      caption: "Wax Palm Tree",
      images: [
        {
          src: "/Wax Palm Tree/wax palm-1.webp",
          alt: "Wax palm tree, full view",
        },
        {
          src: "/Wax Palm Tree/wax palm-2.webp",
          alt: "Wax palm tree, fronds detail",
        },
      ],
    },
    {
      kind: "pricing",
      eyebrow: "Price List",
      title: "Wax palm price by trunk height.",
      accent: "trunk height",
      description:
        "Select a trunk height to see its price, then request a quotation on WhatsApp — every tree is delivered and installed by our team.",
      rows: [
        { height: "1 m", price: "600 AED" },
        { height: "2 m", price: "1,200 AED" },
        { height: "3 m", price: "1,800 AED" },
        { height: "4 m", price: "2,400 AED" },
        { height: "5 m", price: "3,000 AED" },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Best For",
      title: "Where it works best.",
      accent: "works best",
      description:
        "A versatile architectural palm for private and commercial landscapes alike.",
      items: [
        {
          icon: "landmark",
          title: "Parks & Commercial Landscapes",
          text: "Structured planting along avenues and public spaces.",
        },
        {
          icon: "house",
          title: "Home Gardens & Farms",
          text: "A neat feature palm for gardens and farmsteads.",
        },
        {
          icon: "building",
          title: "Commercial Landscapes & Resorts",
          text: "Clean lines for resorts, offices and retail settings.",
        },
        {
          icon: "trees",
          title: "Resorts & Hotels",
          text: "Calm greenery around pools, courtyards and terraces.",
        },
        {
          icon: "flower",
          title: "Events & Hospitality",
          text: "An elegant backdrop for outdoor venues and dining.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Maintenance Tips",
      title: "Care that keeps it thriving.",
      accent: "keeps it thriving",
      description:
        "Straightforward palm care for healthy fronds and a tidy silhouette.",
      items: [
        {
          icon: "droplets",
          title: "Watering",
          text: "Regular deep watering, adjusted for soil dryness and climate.",
        },
        {
          icon: "leaf",
          title: "Full Sun",
          text: "Full sun exposure for strong growth and healthy fronds.",
        },
        {
          icon: "shovel",
          title: "Soil",
          text: "Well-draining soil to prevent water stagnation and root issues.",
        },
        {
          icon: "scissors",
          title: "Pruning",
          text: "Trim dried or damaged fronds to maintain a clean look.",
        },
        {
          icon: "bug",
          title: "Protection",
          text: "Shelter from cold snaps with covering during winter months.",
        },
        {
          icon: "sprout",
          title: "Fertilising",
          text: "Seasonal palm fertiliser for lush, green foliage.",
        },
      ],
    },
    {
      kind: "quote",
      title: "Request a WhatsApp quotation.",
      accent: "quotation",
      text: "Send your required trunk height, quantity and project location for a current quotation — prices range from 600 AED to 3,000 AED depending on size.",
      whatsappText:
        "Hello The Palm Trees, I would like a quotation for wax palm trees. My required trunk height, quantity and project location are:",
    },
    {
      kind: "closing",
      text: "Trunk heights of 1 M, 2 M, 3 M, 4 M and 5 M are available — contact our team to confirm current stock, sizes, delivery and installation.",
    },
  ],
};

const bismarckPalmDetail: ProductDetail = {
  slug: "bismarck-palm",
  name: "Bismarck Palm",
  hero: {
    eyebrow: "Bismarckia Nobilis",
    headline: "Bismarck palms,",
    accent: "silver majesty.",
    description:
      "The Bismarck palm (Bismarckia nobilis) is a magnificent fan palm known for its striking silver-blue fronds and stately trunk — a bold sculptural feature for large gardens, parks and commercial landscapes. Priced at 3,600 AED per meter.",
    image: {
      src: "/Bismarck-Palm.webp",
      alt: "Bismarck palm tree",
    },
  },
  buyBox: {
    badge: "Silver Majesty",
    price: "3,600 AED",
    specs: [
      { label: "Fronds", value: "Silver-blue fan" },
      { label: "Price", value: "3,600 AED per meter" },
      { label: "Stock", value: "In Stock", highlight: true },
    ],
    gallery: [
      { src: "/Bismarck-Palm.webp", alt: "Bismarck palm tree" },
      {
        src: "/Bismarck Palm/Bismarck Palm-1.webp",
        alt: "Bismarck palm tree, full view",
      },
      {
        src: "/Bismarck Palm/Bismarck Palm-2.webp",
        alt: "Bismarck palm tree, silver-blue fronds",
      },
    ],
  },
  sections: [
    {
      kind: "prose",
      eyebrow: "About This Palm",
      title: "A sculptural icon with silver-blue fronds.",
      accent: "silver-blue fronds",
      description:
        "The Bismarck palm is one of the most striking fan palms in cultivation — broad, stiff fronds in a distinctive silver-blue hue sit atop a stout, solitary trunk. Slow to establish and then commanding in presence, it becomes the focal point of any landscape it anchors.",
    },
    {
      kind: "image",
      src: "/Bismarck-Palm.webp",
      alt: "Bismarck palm tree",
      caption: "Bismarck Palm",
      images: [
        {
          src: "/Bismarck Palm/Bismarck Palm-1.webp",
          alt: "Bismarck palm tree, full view",
        },
        {
          src: "/Bismarck Palm/Bismarck Palm-2.webp",
          alt: "Bismarck palm tree, silver-blue fronds",
        },
      ],
    },
    {
      kind: "pairs",
      eyebrow: "Key Points",
      title: "What defines the Bismarck palm.",
      accent: "Bismarck palm",
      items: [
        {
          label: "Fronds",
          value: "Large, fan-shaped, silver-blue foliage",
        },
        {
          label: "Trunk",
          value: "Stout, solitary trunk with a stately presence",
        },
        {
          label: "Height",
          value: "Can reach up to 60 feet in ideal conditions",
        },
        {
          label: "Climate",
          value: "Thrives in hot, tropical and subtropical regions",
        },
        {
          label: "Drought Resistance",
          value: "High once established — low water needs",
        },
        {
          label: "Growth",
          value: "Moderate, settling into a bold architectural form",
        },
        {
          label: "Best Placement",
          value: "Large gardens, entrances, parks and commercial sites",
        },
      ],
    },
    {
      kind: "pairs",
      eyebrow: "Price",
      title: "Bismarck palm price.",
      accent: "price",
      description:
        "All Bismarck palms are priced at 3,600 AED per meter of trunk height — the final figure depends on the size you choose.",
      items: [
        { label: "Price", value: "3,600 AED per meter" },
        {
          label: "Sizing",
          value: "Available in a range of specimen sizes",
        },
        {
          label: "Includes",
          value: "Sourcing, delivery and professional planting",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Best For",
      title: "Where it works best.",
      accent: "works best",
      description:
        "A statement palm that rewards space — ideal where a single bold specimen can breathe.",
      items: [
        {
          icon: "house",
          title: "Home Gardens & Villas",
          text: "A silver-blue centerpiece for large gardens and villas.",
        },
        {
          icon: "landmark",
          title: "Parks & Public Realm",
          text: "Sculptural presence along promenades and open spaces.",
        },
        {
          icon: "building",
          title: "Commercial Landscapes",
          text: "Memorable entrances and courtyards for projects.",
        },
        {
          icon: "trees",
          title: "Resorts & Hotels",
          text: "Bold tropical character around pools and terraces.",
        },
        {
          icon: "flower",
          title: "Events & Hospitality",
          text: "A photogenic backdrop for venues and outdoor events.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Maintenance Tips",
      title: "Care that keeps it thriving.",
      accent: "keeps it thriving",
      description:
        "Straightforward care for healthy fronds and strong establishment.",
      items: [
        {
          icon: "droplets",
          title: "Watering",
          text: "Deep, infrequent watering once established — avoid soggy roots.",
        },
        {
          icon: "leaf",
          title: "Full Sun",
          text: "Full sun for the best silver-blue colour and strong growth.",
        },
        {
          icon: "shovel",
          title: "Soil",
          text: "Well-draining soil to prevent water retention and root rot.",
        },
        {
          icon: "scissors",
          title: "Pruning",
          text: "Remove only old or damaged fronds — let the crown fill out.",
        },
        {
          icon: "bug",
          title: "Protection",
          text: "Shelter young specimens from cold snaps during winter.",
        },
        {
          icon: "sprout",
          title: "Fertilising",
          text: "Seasonal palm fertiliser to support steady, healthy growth.",
        },
      ],
    },
    {
      kind: "quote",
      title: "Request a WhatsApp quotation.",
      accent: "quotation",
      text: "Send your required size, quantity and project location — Bismarck palm specimens are priced on request and our team will reply with current stock and quotation.",
      whatsappText:
        "Hello The Palm Trees, I would like a quotation for Bismarck palm trees. My required size, quantity and project location are:",
    },
    {
      kind: "closing",
      text: "Every Bismarck palm is sourced, delivered and installed to one standard — contact our team to confirm current stock, size, delivery and planting.",
    },
  ],
};

const cutDatePalmTrunksDetail: ProductDetail = {
  slug: "dry-date-trunk",
  name: "Dry Date Trunk",
  hero: {
    eyebrow: "Phoenix Dactylifera Trunks",
    headline: "Dry date palm trunks,",
    accent: "raw character.",
    description:
      "Authentic sections of date palm trunk — the same diamond-grained columns that carry the crowns of our specimens — supplied cut to length for edging, planters, pillars and sculptural landscape features across Dubai and the UAE. A4 m section is450 AED.",
    image: {
      src: "/Dry date palm trunks/Dry-date-palm-trunks.webp",
      alt: "Dry date palm trunk sections",
    },
  },
  buyBox: {
    badge: "Natural Character",
    price: "450 AED",
    specs: [
      { label: "Form", value: "Dry trunk sections" },
      { label: "Price", value: "450 AED ·4 m" },
      { label: "Stock", value: "In Stock", highlight: true },
    ],
    gallery: [
      {
        src: "/Dry date palm trunks/Dry-date-palm-trunks.webp",
        alt: "Dry date palm trunk sections",
      },
      {
        src: "/Dry date palm trunks/Dry-date-palm-trunks-1.webp",
        alt: "Dry date palm trunk, close view of the grain",
      },
      {
        src: "/Dry date palm trunks/Dry-date-palm-trunks-2.webp",
        alt: "Dry date palm trunk sections stacked",
      },
    ],
  },
  sections: [
    {
      kind: "prose",
      eyebrow: "About This Material",
      title: "A piece of the palm, repurposed.",
      accent: "repurposed",
      description:
        "When date palms are pruned, renewed or removed, their trunks live a second life. Each section keeps the signature diamond texture written by years of retired fronds — a warm, fibrous column that no manufactured material can imitate. We cut, select and supply these trunks for landscapers, architects and homeowners who want genuine palm character in their projects.",
    },
    {
      kind: "image",
      src: "/Dry date palm trunks/Dry-date-palm-trunks.webp",
      alt: "Dry date palm trunk sections",
      caption: "Dry Date Trunk",
      images: [
        {
          src: "/Dry date palm trunks/Dry-date-palm-trunks-1.webp",
          alt: "Dry date palm trunk, close view of the grain",
        },
        {
          src: "/Dry date palm trunks/Dry-date-palm-trunks-2.webp",
          alt: "Dry date palm trunk sections stacked",
        },
      ],
    },
    {
      kind: "pairs",
      eyebrow: "Key Points",
      title: "What defines these trunks.",
      accent: "these trunks",
      items: [
        {
          label: "Source",
          value: "Genuine Phoenix dactylifera trunks from palm stock",
        },
        {
          label: "Texture",
          value: "Natural diamond-patterned grain, unique on every section",
        },
        {
          label: "Cut",
          value: "Supplied cut to your required length on request",
        },
        {
          label: "Character",
          value: "Warm fibrous tone that weathers beautifully outdoors",
        },
        {
          label: "Weight",
          value: "Dense and stable — ideal for freestanding features",
        },
        {
          label: "Availability",
          value: "Confirmed per order — stock varies with palm renewals",
        },
      ],
    },
    {
      kind: "pricing",
      eyebrow: "Price",
      title: "Dry trunk pricing.",
      accent: "pricing",
      description:
        "A4 m cut section of date palm trunk is450 AED. Longer or custom lengths are quoted on request.",
      rows: [{ height: "4 m", price: "450 AED" }],
    },
    {
      kind: "cards",
      eyebrow: "Best For",
      title: "Where they work best.",
      accent: "works best",
      description:
        "A raw material with a refined result — at home in both contemporary and traditional landscapes.",
      items: [
        {
          icon: "house",
          title: "Villa Landscapes",
          text: "Natural edging and accents that belong to the garden.",
        },
        {
          icon: "trees",
          title: "Planters & Beds",
          text: "Hollowed sections make striking planters for palms and flowers.",
        },
        {
          icon: "landmark",
          title: "Pillars & Posts",
          text: "Freestanding columns for gates, shading and boundary marks.",
        },
        {
          icon: "building",
          title: "Commercial Features",
          text: "Textured elements for entrances, courtyards and display areas.",
        },
        {
          icon: "flower",
          title: "Events & Styling",
          text: "Rustic backdrops and props for gatherings and photo settings.",
        },
      ],
    },
    {
      kind: "cards",
      eyebrow: "Good To Know",
      title: "Working with palm trunks.",
      accent: "palm trunks",
      description: "Simple guidance for a material that only improves with age.",
      items: [
        {
          icon: "scissors",
          title: "Cut to Size",
          text: "Tell us the length and diameter you need — we prepare it before delivery.",
        },
        {
          icon: "droplets",
          title: "Outdoor Ready",
          text: "Naturally resilient in the UAE climate; seal only if you want a glossier finish.",
        },
        {
          icon: "shovel",
          title: "Easy Setting",
          text: "Stand on a level base or partially bury for stability.",
        },
        {
          icon: "leaf",
          title: "Living Pairings",
          text: "Pairs beautifully with palms, succulents and desert planting.",
        },
        {
          icon: "hammer",
          title: "Workable",
          text: "Can be drilled, shaped and fixed with standard tools.",
        },
        {
          icon: "bug",
          title: "Long-Lasting",
          text: "Dried, inspected sections hold their character for years outdoors.",
        },
      ],
    },
    {
      kind: "quote",
      title: "Request a WhatsApp quotation.",
      accent: "quotation",
      text: "Send your required length, diameter, quantity and project location —4 m cut sections are450 AED and our team will reply with current stock, custom lengths and quotation.",
      whatsappText:
        "Hello The Palm Trees, I would like a quotation for dry date palm trunks (4 m —450 AED). My required length, diameter, quantity and project location are:",
    },
    {
      kind: "closing",
      text: "Every dry date palm trunk is selected, prepared and delivered to one standard — contact our team to confirm current stock, sizes, delivery and any on-site setting you need.",
    },
  ],
};

/* Dry Date Palm Tree Trunk — sibling listing with its own pricing (3 m — 250 AED). */
const cutDatePalmTrunksDetail2: ProductDetail = {
  ...cutDatePalmTrunksDetail,
  slug: "dry-date-palm-tree-trunk",
  name: "Dry Date Palm Tree Trunk",
  hero: {
    ...cutDatePalmTrunksDetail.hero,
    description:
      "Authentic sections of date palm trunk — the same diamond-grained columns that carry the crowns of our specimens — supplied cut to length for edging, planters, pillars and sculptural landscape features across Dubai and the UAE. A 3 m section is 250 AED.",
    image: {
      src: "/Dry Date Palm Tree Trunk/dry-date-palm-tree-trunk.webp",
      alt: "Dry date palm tree trunk sections",
    },
  },
  buyBox: {
    ...cutDatePalmTrunksDetail.buyBox,
    price: "250 AED",
    specs: [
      { label: "Form", value: "Dry trunk sections" },
      { label: "Price", value: "250 AED · 3 m" },
      { label: "Stock", value: "In Stock", highlight: true },
    ],
    gallery: [
      {
        src: "/Dry Date Palm Tree Trunk/dry-date-palm-tree-trunk.webp",
        alt: "Dry date palm tree trunk sections",
      },
      {
        src: "/Dry Date Palm Tree Trunk/dry-date-palm-tree-trunk-1.webp",
        alt: "Dry date palm tree trunk, close view of the grain",
      },
      {
        src: "/Dry Date Palm Tree Trunk/dry-date-palm-tree-trunk-2.webp",
        alt: "Dry date palm tree trunk sections stacked",
      },
    ],
  },
  sections: cutDatePalmTrunksDetail.sections.map((section) => {
    if (section.kind === "image") {
      return {
        ...section,
        src: "/Dry Date Palm Tree Trunk/dry-date-palm-tree-trunk.webp",
        alt: "Dry date palm tree trunk sections",
        caption: "Dry Date Palm Tree Trunk",
        images: [
          {
            src: "/Dry Date Palm Tree Trunk/dry-date-palm-tree-trunk-1.webp",
            alt: "Dry date palm tree trunk, close view of the grain",
          },
          {
            src: "/Dry Date Palm Tree Trunk/dry-date-palm-tree-trunk-2.webp",
            alt: "Dry date palm tree trunk sections stacked",
          },
        ],
      };
    }
    if (section.kind === "pricing") {
      return {
        ...section,
        description:
          "A 3 m cut section of date palm trunk is 250 AED. Longer or custom lengths are quoted on request.",
        rows: [{ height: "3 m", price: "250 AED" }],
      };
    }
    if (section.kind === "quote") {
      return {
        ...section,
        text: "Send your required length, diameter, quantity and project location — 3 m cut sections are 250 AED and our team will reply with current stock, custom lengths and quotation.",
        whatsappText:
          "Hello The Palm Trees, I would like a quotation for dry date palm trunks (3 m — 250 AED). My required length, diameter, quantity and project location are:",
      };
    }
    return section;
  }),
};

export const PRODUCT_DETAILS: ProductDetail[] = [
  coconutPalmDetail,
  coconutPalmDetail2,
  datePalmDetail2,
  datePalmDetail,
  cutDatePalmTrunksDetail,
  cutDatePalmTrunksDetail2,
  oliveTreeDetail,
  pakistaniWashingtonDetail,
  spanishWashingtonDetail,
  waxPalmDetail,
  bismarckPalmDetail,
];

export function getProductDetail(slug: string): ProductDetail | undefined {
  return PRODUCT_DETAILS.find((detail) => detail.slug === slug);
}
