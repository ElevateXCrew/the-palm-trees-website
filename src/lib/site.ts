/* ------------------------------------------------------------------ */
/*  Central site data — all brand copy, imagery and placeholder        */
/*  details live here so the client can replace them in one place.     */
/* ------------------------------------------------------------------ */

export type View =
  | "home"
  | "products"
  | "product-detail"
  | "gallery"
  | "about"
  | "blog"
  | "blog-detail"
  | "contact"
  | "privacy";

export const SITE = {
  url: "https://www.thepalmtrees.ae",
  name: "The Palm Trees",
  tagline: "Dubai’s Finest Date Palms",
  description:
    "The Palm Trees cultivates and curates exceptional date palm trees for Dubai’s most discerning gardens, estates and landscapes — from hand-selected nursery specimens to white-glove delivery and planting.",
  /* Placeholder contact details — replace with the client’s real data */
  phone: "+971 54 410 5298",
  phoneHref: "https://wa.me/971544105298",
  email: "thepalmtrees26@gmail.com",
  emailHref: "mailto:thepalmtrees26@gmail.com",
  address: "UAE Dubai 25314 Dubai, United Arab Emirates",
  hours: "Saturday – Thursday · 9:00 AM – 6:00 PM",
} as const;

export const NAV_LINKS: Array<{ id: View; label: string }> = [
  { id: "home", label: "Home" },
  { id: "products", label: "Products" },
  { id: "gallery", label: "Gallery" },
  { id: "about", label: "About" },
  { id: "blog", label: "Blog" },
  { id: "contact", label: "Contact" },
];

export const IMAGES = {
  heroGrove: {
    src: "/images/palm-grove-wide.webp",
    alt: "Date palm grove at golden sunrise with warm light filtering through tall trunks",
  },
  productSpecimen: {
    src: "/images/palm-product.webp",
    alt: "Young date palm tree with feather-shaped green fronds in a manicured nursery",
  },
  plantation: {
    src: "/images/plantation-rows.webp",
    alt: "Rows of cultivated date palm trees at a plantation",
  },
  nurseryAvenue: {
    src: "/images/nursery-avenue.webp",
    alt: "Potted young palms lining a bright nursery avenue",
  },
  villaGarden: {
    src: "/images/villa-garden.webp",
    alt: "Mature date palm beside a private villa pool",
  },
  villaPool: {
    src: "/images/villa-pool.webp",
    alt: "Resort-style pool terrace framed by date palms",
  },
  villaEntrance: {
    src: "/images/villa-entrance.webp",
    alt: "Symmetrical villa entrance landscaped with date palms",
  },
  parkWalk: {
    src: "/images/park-walk.webp",
    alt: "Landscaped park walkway lined with date palms",
  },
  gardenEvent: {
    src: "/images/garden-event.webp",
    alt: "Elegant garden gathering beneath date palm canopies",
  },
  datesYellow: {
    src: "/images/dates-yellow.webp",
    alt: "Clusters of golden dates hanging beneath palm fronds",
  },
  datesRed: {
    src: "/images/dates-red.webp",
    alt: "Vivid red date clusters glowing against the sky",
  },
} as const;

export const WHY_CHOOSE_US = [
  {
    key: "quality",
    title: "Premium Quality",
    text: "Every specimen meets exacting standards of health, symmetry and vitality before it carries our name.",
  },
  {
    key: "selection",
    title: "Carefully Selected Palms",
    text: "We walk the rows ourselves, choosing only palms with balanced crowns and flawless trunks.",
  },
  {
    key: "beauty",
    title: "Exceptional Natural Beauty",
    text: "Sculptural trunks, feathered crowns and golden fruit — a living architecture found nowhere else.",
  },
  {
    key: "service",
    title: "Professional Service",
    text: "From first consultation to final planting, a dedicated specialist guides every step of the journey.",
  },
  {
    key: "satisfaction",
    title: "Customer Satisfaction",
    text: "Long after the palm is planted, our after-care team remains on hand to keep it thriving.",
  },
  {
    key: "delivery",
    title: "Delivery & Planting",
    text: "White-glove transport and expert planting handled by our own team, from gate to ground.",
  },
] as const;

export const PROMISE_STRIP = [
  "Hand-Selected Specimens",
  "Expert Cultivation",
  "White-Glove Delivery",
  "Planting Guidance",
  "After-Care Support",
] as const;

export const SHOWCASE = [
  {
    image: {
      src: "/gallery/gallery-01.webp",
      alt: "Row of mature fan palms rising above green groundcover",
    },
    title: "Fan Palm Avenue",
    caption: "Mature fan palms holding a green line against the sky",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    image: {
      src: "/gallery/gallery-05.webp",
      alt: "Date palm crown of fronds against a clear blue sky",
    },
    title: "Crown Against Blue",
    caption: "Fronds drawn against the desert sky",
    span: "",
  },
  {
    image: {
      src: "/Olive trees/olive trees-1.webp",
      alt: "Olive tree with a characterful trunk and silvery canopy",
    },
    title: "Silver & Shade",
    caption: "An olive tree — patience, trunk and quiet canopy",
    span: "",
  },
  {
    image: {
      src: "/gallery/gallery-04.webp",
      alt: "Neat rows of date palms in a cultivated grove",
    },
    title: "Grove Lines",
    caption: "Rhythm and order in the grove rows",
    span: "md:col-span-2",
  },
  {
    image: {
      src: "/Coconut Palm Plant/Coconut palm plant-1.webp",
      alt: "Coconut palm tree with arching fronds",
    },
    title: "Tropical Presence",
    caption: "A coconut palm bringing movement to the landscape",
    span: "",
  },
  {
    image: {
      src: "/Bismarck Palm/Bismarck Palm-2.webp",
      alt: "Close view of Bismarck palm silver-blue fronds",
    },
    title: "Fronds in Full Fan",
    caption: "Silver-blue fronds that anchor any focal point",
    span: "",
  },
] as const;

export const PRODUCT = {
  name: "The Signature Date Palm",
  latin: "Phoenix dactylifera",
  bandTitle: "The Signature Date Palm",
  intro: [
    "Few trees carry the presence of a date palm. Rising from a single sculptural trunk, its crown of arching feather-shaped fronds moves with the desert breeze — casting soft, shifting shade and bearing clusters of golden fruit each season.",
          "At The Palm Trees, every date palm is nursery-cultivated in the UAE climate and hand-selected at maturity for form, health and character, then delivered and planted with complete white-glove care.",
  ],
  quickFacts: [
    { label: "Light", value: "Full sun" },
    { label: "Habit", value: "Single sculptural trunk" },
    { label: "Climate", value: "Born for arid heat" },
    { label: "Harvest", value: "Clusters of sweet dates" },
  ],
  overview: [
    "The date palm — Phoenix dactylifera — has anchored life in the Arabian Peninsula for millennia. It is simultaneously architecture and agriculture: a vertical column of texture crowned by a fountain of pinnate fronds, and a tree whose fruit has sweetened desert life for thousands of years.",
    "General species information is shown here. Exact characteristics of each available specimen — including height, age and variety — are confirmed with our team at the time of enquiry.",
  ],
  quickInfo: [
    { label: "Origin", value: "Middle East & North Africa" },
    { label: "Growth habit", value: "Solitary trunk, feathered crown" },
    { label: "Ideal climate", value: "Hot, dry summers" },
    { label: "Fruit", value: "Elongated sweet dates" },
  ],
  features: [
    {
      key: "sun",
      title: "Sun-Loving",
      text: "Thrives in the intense light of the UAE, growing stronger through the summer months.",
    },
    {
      key: "water",
      title: "Water-Wise",
      text: "Once established, remarkably drought-tolerant — an elegant answer to the desert.",
    },
    {
      key: "heat",
      title: "Desert Hardy",
      text: "Bred by centuries of arid climate, comfortable in heat where other trees fail.",
    },
    {
      key: "fruit",
      title: "Bountiful Harvests",
      text: "Mature crowns hang with generous clusters of dates, ripening from gold to amber.",
    },
    {
      key: "form",
      title: "Architectural Form",
      text: "A living column and canopy — instant scale, rhythm and silhouette for any landscape.",
    },
    {
      key: "shade",
      title: "Shade & Privacy",
      text: "Layered fronds cool terraces and soften sight-lines with gentle, natural screening.",
    },
  ],
  appearance: [
    {
      label: "Trunk",
      value: "Distinctive diamond-patterned texture of retired frond bases",
      placeholder: false,
    },
    {
      label: "Fronds",
      value: "Long, arching pinnate fronds with fine sword-like leaflets",
      placeholder: false,
    },
    {
      label: "Crown",
      value: "Dense, symmetrical dome of living green",
      placeholder: false,
    },
    {
      label: "Fruit",
      value: "Heavy clusters of elongated dates, ripening from gold to amber",
      placeholder: false,
    },
    {
      label: "Height on purchase",
      value: "To be confirmed with our team per specimen",
      placeholder: true,
    },
    {
      label: "Age & variety",
      value: "To be confirmed with our team per specimen",
      placeholder: true,
    },
  ],
  applications: [
    {
      image: IMAGES.villaEntrance,
      title: "Private Villas & Gardens",
      text: "A single magnificent specimen — or a gentle grove — to anchor the heart of a home.",
    },
    {
      image: IMAGES.parkWalk,
      title: "Avenues & Public Spaces",
      text: "Rhythmic rows that give boulevards and promenades their unmistakable Dubai character.",
    },
    {
      image: IMAGES.villaPool,
      title: "Resorts & Poolscapes",
      text: "Resort-grade atmosphere: shifting shade, silhouette and light beside water.",
    },
  ],
  care: [
    {
      step: "01",
      title: "Planting",
      text: "Position in full sun with generous spacing and free-draining soil; our team handles the full planting on request.",
    },
    {
      step: "02",
      title: "Watering",
      text: "Deep, regular watering while the palm establishes; mature palms are highly drought-tolerant.",
    },
    {
      step: "03",
      title: "Feeding",
      text: "A balanced slow-release feed through the growing season keeps fronds deep green and fruit generous.",
    },
    {
      step: "04",
      title: "Pruning",
      text: "Remove dried fronds and old fruit stalks to keep the crown clean, safe and beautifully symmetrical.",
    },
  ],
} as const;

export const SUBJECT_OPTIONS = [
  "Purchase inquiry",
  "Site visit & consultation",
  "Delivery & planting",
  "After-care support",
  "Other",
] as const;

export const SOCIALS = [
  { label: "Instagram", href: "https://www.instagram.com/thepalmtrees_uae/", key: "instagram" },
  { label: "Facebook", href: "https://www.facebook.com/thepalmtreesuae/", key: "facebook" },
] as const;
