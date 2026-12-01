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
      src: IMAGES.plantation.src,
      alt: IMAGES.plantation.alt,
    },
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
      kind: "pairs",
      eyebrow: "Price",
      title: "Pakistani Washington palm price.",
      accent: "price",
      description:
        "Prices vary with trunk height and specification. Contact our team for current stock and a tailored quotation.",
      items: [
        { label: "Price Range", value: "450 AED – 3,600 AED" },
        { label: "Trunk Height 1 m", value: "450 AED" },
        {
          label: "Customisation",
          value: "Trunk height customisation options available",
        },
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

export const PRODUCT_DETAILS: ProductDetail[] = [
  pakistaniWashingtonDetail,
];

export function getProductDetail(slug: string): ProductDetail | undefined {
  return PRODUCT_DETAILS.find((detail) => detail.slug === slug);
}
