/* ------------------------------------------------------------------ */
/*  Product catalogue — six Date Palm varieties.                       */
/*  All copy is editable demo content: no measurements, ages or        */
/*  certifications are invented; unknown values stay placeholders.     */
/* ------------------------------------------------------------------ */

export type FeatureKey =
  | "sun"
  | "water"
  | "heat"
  | "fruit"
  | "form"
  | "shade"
  | "crown"
  | "sweet"
  | "grace"
  | "hardy"
  | "heritage";

export interface ProductFeature {
  key: FeatureKey;
  title: string;
  text: string;
}

export interface ProductImage {
  src: string;
  alt: string;
  title: string;
  note: string;
}

export interface ProductRow {
  label: string;
  value: string;
  placeholder: boolean;
}

export interface ProductApplication {
  image: { src: string; alt: string };
  title: string;
  text: string;
}

export interface Product {
  slug: string;
  name: string;
  latin: string;
  epithet: string;
  card: { src: string; alt: string };
  short: string;
  intro: [string, string];
  quickFacts: { label: string; value: string }[];
  gallery: ProductImage[];
  overview: string[];
  quickInfo: { label: string; value: string }[];
  features: ProductFeature[];
  appearance: ProductRow[];
  applications: ProductApplication[];
  careNote: string;
}

const villaGarden = {
  src: "/images/villa-garden.webp",
  alt: "Mature date palm beside a private villa pool",
};
const villaPool = {
  src: "/images/villa-pool.webp",
  alt: "Resort-style pool terrace framed by date palms",
};
const villaEntrance = {
  src: "/images/villa-entrance.webp",
  alt: "Symmetrical villa entrance landscaped with date palms",
};
const parkWalk = {
  src: "/images/park-walk.webp",
  alt: "Landscaped park walkway lined with date palms",
};
const gardenEvent = {
  src: "/images/garden-event.webp",
  alt: "Elegant garden gathering beneath date palm canopies",
};
const plantation = {
  src: "/images/plantation-rows.webp",
  alt: "Rows of cultivated date palm trees at a plantation",
};
const nurseryAvenue = {
  src: "/images/nursery-avenue.webp",
  alt: "Potted young palms lining a bright nursery avenue",
};
const datesYellow = {
  src: "/images/dates-yellow.webp",
  alt: "Clusters of golden dates hanging beneath palm fronds",
};
const datesRed = {
  src: "/images/dates-red.webp",
  alt: "Vivid red date clusters glowing against the sky",
};

export const PRODUCTS: Product[] = [
  {
    slug: "medjool",
    name: "Medjool Date Palm",
    latin: "Phoenix dactylifera 'Medjool'",
    epithet: "The King of Dates",
    card: {
      src: "/images/medjool-palm.webp",
      alt: "Majestic Medjool date palm with a thick trunk and deep-green crown in a luxury Dubai garden",
    },
    short:
      "A majestic specimen with a bold trunk and a fountain of deep-green fronds — famed for large, soft, caramel-sweet dates.",
    intro: [
      "Few palms carry the presence of the Medjool. Its broad, sculptural trunk rises into a generous crown of arching fronds, casting deep, cooling shade — while each season the crown hangs with some of the largest and most prized dates grown anywhere in the oasis world.",
      "At The Palm Trees, Medjool specimens are nursery-cultivated in the UAE climate and selected by hand for crown balance, trunk character and vitality before they are offered to clients.",
    ],
    quickFacts: [
      { label: "Light", value: "Full sun" },
      { label: "Habit", value: "Bold solitary trunk" },
      { label: "Climate", value: "Heat-loving" },
      { label: "Fruit", value: "Large, soft & caramel-sweet" },
    ],
    gallery: [
      {
        src: "/images/medjool-palm.webp",
        alt: "Majestic Medjool date palm with a thick trunk and deep-green crown",
        title: "The Specimen",
        note: "Bold trunk, balanced crown",
      },
      {
        src: datesYellow.src,
        alt: "Clusters of golden dates hanging beneath palm fronds",
        title: "Golden Clusters",
        note: "Fruit forming beneath the crown",
      },
      {
        src: villaGarden.src,
        alt: "Mature date palm beside a private villa pool",
        title: "In the Landscape",
        note: "Anchoring a private garden",
      },
      {
        src: plantation.src,
        alt: "Rows of cultivated date palm trees at a plantation",
        title: "The Nursery Rows",
        note: "Cultivated in the UAE climate",
      },
      {
        src: gardenEvent.src,
        alt: "Elegant garden gathering beneath date palm canopies",
        title: "Evenings Beneath",
        note: "Shade made for gatherings",
      },
    ],
    overview: [
      "The Medjool is the variety most people picture when they imagine a royal date palm. Originally carried from Moroccan oasis groves to plantations across the Middle East and beyond, it earned the title “King of Dates” for fruit that is unusually large, soft and richly caramel-flavoured.",
      "As a landscape tree it is equally generous: a thick trunk with the signature diamond texture, a wide crown of deep green pinnate fronds, and a silhouette that reads instantly as luxury. General variety information is shown here — exact characteristics of each available specimen, including height and age, are confirmed with our team at the time of enquiry.",
    ],
    quickInfo: [
      { label: "Origin", value: "Moroccan oasis heritage" },
      { label: "Growth habit", value: "Stately trunk, broad crown" },
      { label: "Ideal climate", value: "Hot, dry summers" },
      { label: "Fruit", value: "Large amber-brown, honey-caramel" },
    ],
    features: [
      {
        key: "heritage",
        title: "Royal Heritage",
        text: "A variety with centuries of prestige — the benchmark against which other dates are judged.",
      },
      {
        key: "form",
        title: "Architectural Statement",
        text: "Thick trunk and broad crown deliver instant scale, rhythm and grandeur to any composition.",
      },
      {
        key: "fruit",
        title: "Generous Clusters",
        text: "Mature crowns hang with large, soft dates that ripen from gold to deep caramel-amber.",
      },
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
        key: "shade",
        title: "Living Canopy",
        text: "Layered fronds cool terraces and soften sight-lines with gentle, natural screening.",
      },
    ],
    appearance: [
      { label: "Trunk", value: "Bold, diamond-patterned texture of retired frond bases", placeholder: false },
      { label: "Fronds", value: "Long, arching pinnate fronds in deep green", placeholder: false },
      { label: "Crown", value: "Dense, broad dome of living green", placeholder: false },
      { label: "Fruit", value: "Large, soft elongated dates with caramel-amber skin", placeholder: false },
      { label: "Height on purchase", value: "To be confirmed with our team per specimen", placeholder: true },
      { label: "Age & certification", value: "To be confirmed with our team per specimen", placeholder: true },
    ],
    applications: [
      {
        image: villaGarden,
        title: "Private Villas & Estates",
        text: "A single magnificent specimen — or a gentle grove — to anchor the heart of a home.",
      },
      {
        image: parkWalk,
        title: "Grand Avenues & Boulevards",
        text: "Rhythmic rows that give driveways and promenades their unmistakable Dubai character.",
      },
      {
        image: villaPool,
        title: "Resorts & Poolscapes",
        text: "Resort-grade atmosphere: shifting shade, silhouette and light beside water.",
      },
    ],
    careNote:
      "Medjool crowns appreciate a seasonal clean-up — removing dried fronds and old fruit stalks keeps the bold silhouette crisp.",
  },
  {
    slug: "deglet-noor",
    name: "Deglet Noor Date Palm",
    latin: "Phoenix dactylifera 'Deglet Noor'",
    epithet: "The Queen of Dates",
    card: {
      src: "/images/deglet-noor-palm.webp",
      alt: "Elegant slender Deglet Noor date palm with translucent golden date clusters",
    },
    short:
      "Slender, graceful and luminous — the variety behind the famed 'dates of light', with refined semi-dry golden fruit.",
    intro: [
      "Deglet Noor — literally “date of light” — is named for the way sunlight glows through its slender, translucent fruit. The palm itself is a study in elegance: a more delicate habit, gracefully drooping fronds and a composed, airy crown.",
      "Our Deglet Noor specimens are selected for symmetry and poise, then cultivated on under the UAE sun until they are ready for the landscape.",
    ],
    quickFacts: [
      { label: "Light", value: "Full sun" },
      { label: "Habit", value: "Slender & graceful" },
      { label: "Climate", value: "Born for arid heat" },
      { label: "Fruit", value: "Golden, semi-dry & translucent" },
    ],
    gallery: [
      {
        src: "/images/deglet-noor-palm.webp",
        alt: "Elegant slender Deglet Noor date palm with golden date clusters",
        title: "The Specimen",
        note: "Poised and luminous",
      },
      {
        src: datesRed.src,
        alt: "Vivid date clusters glowing against the sky",
        title: "Light in the Fruit",
        note: "The famous translucence",
      },
      {
        src: parkWalk.src,
        alt: "Landscaped park walkway lined with date palms",
        title: "Avenues of Light",
        note: "Rhythm for public spaces",
      },
      {
        src: nurseryAvenue.src,
        alt: "Potted young palms lining a bright nursery avenue",
        title: "Young Elegance",
        note: "The next generation",
      },
      {
        src: plantation.src,
        alt: "Rows of cultivated date palm trees at a plantation",
        title: "The Nursery Rows",
        note: "Where poise is trained",
      },
    ],
    overview: [
      "Long cultivated across the oases of the Sahara, Deglet Noor built its reputation on fruit of remarkable clarity — elongated, golden and semi-dry, with a gentle chew rather than heavy softness. It remains the world's most exported table date for good reason.",
      "In the landscape it plays a different role to the Medjool: lighter, more vertical, more reserved. Planted in rhythm it reads like calligraphy against the sky. General variety information is shown here — specimen specifics are confirmed with our team at the time of enquiry.",
    ],
    quickInfo: [
      { label: "Origin", value: "Saharan oasis heritage" },
      { label: "Growth habit", value: "Slender trunk, airy crown" },
      { label: "Ideal climate", value: "Hot, dry summers" },
      { label: "Fruit", value: "Golden, elongated, semi-dry" },
    ],
    features: [
      {
        key: "grace",
        title: "Delicate Silhouette",
        text: "A lighter habit and drooping fronds bring elegance without overwhelming smaller spaces.",
      },
      {
        key: "fruit",
        title: "Translucent Golden Fruit",
        text: "The famed 'dates of light' — slender, golden and glowing when ripe.",
      },
      {
        key: "sun",
        title: "Sun-Loving",
        text: "At its best in full desert light, where the fruit develops its signature clarity.",
      },
      {
        key: "water",
        title: "Water-Wise",
        text: "Established palms shrug off long dry spells with quiet resilience.",
      },
      {
        key: "form",
        title: "Rhythm by Repetition",
        text: "Its regular form makes it the classic choice for avenues and colonnades of palms.",
      },
      {
        key: "heat",
        title: "Desert Hardy",
        text: "Bred by centuries of arid climate, comfortable in heat where other trees fail.",
      },
    ],
    appearance: [
      { label: "Trunk", value: "Slender, cleanly textured, gently tapering", placeholder: false },
      { label: "Fronds", value: "Gracefully arching pinnate fronds", placeholder: false },
      { label: "Crown", value: "Airy, composed and symmetrical", placeholder: false },
      { label: "Fruit", value: "Elongated golden dates, semi-dry with light chew", placeholder: false },
      { label: "Height on purchase", value: "To be confirmed with our team per specimen", placeholder: true },
      { label: "Age & certification", value: "To be confirmed with our team per specimen", placeholder: true },
    ],
    applications: [
      {
        image: parkWalk,
        title: "Avenues & Promenades",
        text: "The definitive avenue palm — regular, rhythmic and reliable in long rows.",
      },
      {
        image: gardenEvent,
        title: "Courtyards & Gardens",
        text: "Graceful presence for courtyards where elegance matters more than mass.",
      },
      {
        image: villaPool,
        title: "Hospitality Terraces",
        text: "Light, airy shade and a refined silhouette for terraces and pool gardens.",
      },
    ],
    careNote:
      "Deglet Noor responds beautifully to consistent deep watering through the establishment season and a light annual feed.",
  },
  {
    slug: "barhi",
    name: "Barhi Date Palm",
    latin: "Phoenix dactylifera 'Barhi'",
    epithet: "Golden Syrup, Fresh from the Crown",
    card: {
      src: "/images/barhi-palm.webp",
      alt: "Date palm with heavy clusters of round golden-yellow Barhi dates",
    },
    short:
      "A generous bearer of round, golden dates — prized crisp at the yellow stage and lusciously soft when fully ripe.",
    intro: [
      "The Barhi is the palm for people who love dates at every stage. Its round fruit is enjoyed crunchy and golden straight from the crown, then again — syrupy and soft — at full ripeness. Few varieties offer two harvests of character in one season.",
      "Our Barhi specimens are chosen for heavy, well-formed clusters and healthy, vivid crowns.",
    ],
    quickFacts: [
      { label: "Light", value: "Full sun" },
      { label: "Habit", value: "Rounded, generous crown" },
      { label: "Climate", value: "Born for arid heat" },
      { label: "Fruit", value: "Round, golden & honeyed" },
    ],
    gallery: [
      {
        src: "/images/barhi-palm.webp",
        alt: "Date palm with heavy clusters of round golden-yellow Barhi dates",
        title: "The Specimen",
        note: "Heavy with golden fruit",
      },
      {
        src: datesYellow.src,
        alt: "Clusters of golden dates hanging beneath palm fronds",
        title: "Golden Rounds",
        note: "The signature khalal stage",
      },
      {
        src: gardenEvent.src,
        alt: "Elegant garden gathering beneath date palm canopies",
        title: "Garden Centrepiece",
        note: "Fruit and shade together",
      },
      {
        src: villaPool.src,
        alt: "Resort-style pool terrace framed by date palms",
        title: "Terrace Company",
        note: "Golden clusters over water",
      },
      {
        src: nurseryAvenue.src,
        alt: "Potted young palms lining a bright nursery avenue",
        title: "Young & Vigorous",
        note: "Raised for generosity",
      },
    ],
    overview: [
      "Barhi takes its name from the Arabic for a full moon — a nod to the round, golden fruit that sets it apart. In the khalal stage the dates are crisp, faintly sweet and eaten like a fresh fruit; left to ripen they turn soft, amber and honeyed.",
      "The palm itself is vigorous and generous, with a rounded crown that bears its clusters proudly. General variety information is shown here — specimen specifics are confirmed with our team at the time of enquiry.",
    ],
    quickInfo: [
      { label: "Origin", value: "Classic Gulf variety" },
      { label: "Growth habit", value: "Vigorous, rounded crown" },
      { label: "Ideal climate", value: "Hot, dry summers" },
      { label: "Fruit", value: "Round, golden, two-stage harvest" },
    ],
    features: [
      {
        key: "sweet",
        title: "Honeyed Fresh Flavour",
        text: "From crisp-golden to syrup-soft, the Barhi offers sweetness at every stage of ripeness.",
      },
      {
        key: "fruit",
        title: "Abundant Golden Clusters",
        text: "A famously generous bearer — crowns hang heavy with round golden fruit.",
      },
      {
        key: "sun",
        title: "Sun-Loving",
        text: "Full desert sun develops the colour and sugar that make Barhi famous.",
      },
      {
        key: "water",
        title: "Water-Wise",
        text: "Deep, infrequent watering suits it perfectly once established.",
      },
      {
        key: "shade",
        title: "Generous Shade",
        text: "A rounded crown of layered fronds creates a wide, cool pool of shade.",
      },
      {
        key: "hardy",
        title: "Reliable Performer",
        text: "An easy, dependable variety that rewards modest care with heavy harvests.",
      },
    ],
    appearance: [
      { label: "Trunk", value: "Classic diamond-textured, sturdy", placeholder: false },
      { label: "Fronds", value: "Vivid green, arching pinnate fronds", placeholder: false },
      { label: "Crown", value: "Rounded and generous", placeholder: false },
      { label: "Fruit", value: "Round golden dates — crisp yellow when fresh, amber when ripe", placeholder: false },
      { label: "Height on purchase", value: "To be confirmed with our team per specimen", placeholder: true },
      { label: "Age & certification", value: "To be confirmed with our team per specimen", placeholder: true },
    ],
    applications: [
      {
        image: villaGarden,
        title: "Family Gardens",
        text: "A fruiting palm children can watch through the season — from gold to amber.",
      },
      {
        image: plantation,
        title: "Edible Landscapes",
        text: "The centrepiece of any kitchen garden or orchard-style planting.",
      },
      {
        image: gardenEvent,
        title: "Courtyard Shade",
        text: "A generous canopy for afternoon shade and seasonal harvests alike.",
      },
    ],
    careNote:
      "Thin heavy Barhi clusters early in the season so branches aren't overburdened — the crown will reward you with even, show-quality bunches.",
  },
  {
    slug: "khalas",
    name: "Khalas Date Palm",
    latin: "Phoenix dactylifera 'Khalas'",
    epithet: "The Balanced Classic",
    card: {
      src: "/images/khalas-palm.webp",
      alt: "Date palm with dense clusters of glossy amber-brown Khalas dates",
    },
    short:
      "A Gulf favourite with a gentle chew and warm caramel-brown fruit — an easy, dependable beauty for everyday landscapes.",
    intro: [
      "Khalas — the name means “enough”, as in enough sweetness — is the balanced classic of Gulf date culture. Its medium-soft fruit carries warm caramel notes without heaviness, and the palm itself is handsome, regular and effortlessly at home in the desert.",
      "We select Khalas specimens for crown symmetry and clean trunk form, ready for streetscapes and gardens alike.",
    ],
    quickFacts: [
      { label: "Light", value: "Full sun" },
      { label: "Habit", value: "Regular, well-composed" },
      { label: "Climate", value: "Desert dependable" },
      { label: "Fruit", value: "Amber-brown, soft & caramel" },
    ],
    gallery: [
      {
        src: "/images/khalas-palm.webp",
        alt: "Date palm with dense clusters of glossy amber-brown Khalas dates",
        title: "The Specimen",
        note: "Composed and dependable",
      },
      {
        src: datesRed.src,
        alt: "Vivid date clusters glowing against the sky",
        title: "Amber Glow",
        note: "Caramel tones in the sun",
      },
      {
        src: villaEntrance.src,
        alt: "Symmetrical villa entrance landscaped with date palms",
        title: "At the Entrance",
        note: "Welcome, framed in green",
      },
      {
        src: parkWalk.src,
        alt: "Landscaped park walkway lined with date palms",
        title: "Streetside Grace",
        note: "Made for everyday landscapes",
      },
      {
        src: plantation.src,
        alt: "Rows of cultivated date palm trees at a plantation",
        title: "The Nursery Rows",
        note: "Reliability, cultivated",
      },
    ],
    overview: [
      "A staple of Arabian date culture, Khalas strikes the balance that makes a date universally loved: soft but not sticky, sweet but not heavy, with a warm amber-brown colour and a gentle caramel finish.",
      "In the landscape it is the dependable all-rounder — regular in form, tolerant by nature and handsome in rows or as a single specimen. General variety information is shown here — specimen specifics are confirmed with our team at the time of enquiry.",
    ],
    quickInfo: [
      { label: "Origin", value: "Arabian Gulf heritage" },
      { label: "Growth habit", value: "Regular, medium crown" },
      { label: "Ideal climate", value: "Hot, dry summers" },
      { label: "Fruit", value: "Amber-brown, medium-soft" },
    ],
    features: [
      {
        key: "sweet",
        title: "Caramel-Brown Fruit",
        text: "Warm amber-brown dates with a gentle chew and a soft caramel finish.",
      },
      {
        key: "hardy",
        title: "Desert Dependable",
        text: "An unfussy variety that thrives with ordinary care in ordinary ground.",
      },
      {
        key: "sun",
        title: "Sun-Loving",
        text: "Full light keeps the crown dense and the fruit colour deep.",
      },
      {
        key: "water",
        title: "Water-Wise",
        text: "Comfortable through long, dry UAE summers once established.",
      },
      {
        key: "form",
        title: "Neat Composition",
        text: "A regular habit that lines streets and frames entrances beautifully.",
      },
      {
        key: "heat",
        title: "Heat-Tuned",
        text: "At its finest exactly where other trees surrender — the peak of summer.",
      },
    ],
    appearance: [
      { label: "Trunk", value: "Clean, diamond-patterned, upright", placeholder: false },
      { label: "Fronds", value: "Bright green, softly arching", placeholder: false },
      { label: "Crown", value: "Medium, regular and balanced", placeholder: false },
      { label: "Fruit", value: "Amber-brown elongated dates, medium-soft", placeholder: false },
      { label: "Height on purchase", value: "To be confirmed with our team per specimen", placeholder: true },
      { label: "Age & certification", value: "To be confirmed with our team per specimen", placeholder: true },
    ],
    applications: [
      {
        image: parkWalk,
        title: "Streetscapes & Walkways",
        text: "The everyday workhorse of Dubai's leafy streets and garden paths.",
      },
      {
        image: villaEntrance,
        title: "Villa Entrances",
        text: "A welcoming pair of palms framing the arrival experience.",
      },
      {
        image: plantation,
        title: "Community Plantings",
        text: "Reliable, even and handsome in parks and neighbourhood landscapes.",
      },
    ],
    careNote:
      "A simple annual rhythm — feed, water deeply, prune dead fronds — keeps Khalas looking composed year after year.",
  },
  {
    slug: "sukkari",
    name: "Sukkari Date Palm",
    latin: "Phoenix dactylifera 'Sukkari'",
    epithet: "The Sweet One",
    card: {
      src: "/images/sukkari-palm.webp",
      alt: "Date palm with generous clusters of soft golden Sukkari dates in a palace garden",
    },
    short:
      "Revered across the Gulf for fruit that melts like sugar — a bright-crowned palm with generous golden clusters.",
    intro: [
      "Sukkari — “the sweet one” — needs little introduction in the Gulf. Its golden fruit is famed for a melting, crystalline sweetness that has made it a centrepiece of hospitality from Riyadh to Dubai.",
      "Our Sukkari specimens are selected for bright, symmetrical crowns and generously set clusters.",
    ],
    quickFacts: [
      { label: "Light", value: "Full sun" },
      { label: "Habit", value: "Bright, symmetrical crown" },
      { label: "Climate", value: "Born for arid heat" },
      { label: "Fruit", value: "Golden, soft & meltingly sweet" },
    ],
    gallery: [
      {
        src: "/images/sukkari-palm.webp",
        alt: "Date palm with generous clusters of soft golden Sukkari dates",
        title: "The Specimen",
        note: "Bright crown, golden fruit",
      },
      {
        src: datesYellow.src,
        alt: "Clusters of golden dates hanging beneath palm fronds",
        title: "The Sweet One",
        note: "Golden clusters in season",
      },
      {
        src: villaPool.src,
        alt: "Resort-style pool terrace framed by date palms",
        title: "Resort Company",
        note: "Elegance beside water",
      },
      {
        src: gardenEvent.src,
        alt: "Elegant garden gathering beneath date palm canopies",
        title: "Evenings Beneath",
        note: "Hospitality under the crown",
      },
      {
        src: nurseryAvenue.src,
        alt: "Potted young palms lining a bright nursery avenue",
        title: "Young & Bright",
        note: "Symmetry from the start",
      },
    ],
    overview: [
      "Among connoisseurs of the Gulf, Sukkari is the measure of sweetness — soft, pale-gold fruit with a texture that dissolves on the tongue. The variety's reputation alone makes it a conversation piece in any landscape.",
      "The palm matches its fruit: a luminous, well-ordered crown over a clean, upright trunk. General variety information is shown here — specimen specifics are confirmed with our team at the time of enquiry.",
    ],
    quickInfo: [
      { label: "Origin", value: "Gulf connoisseur heritage" },
      { label: "Growth habit", value: "Upright trunk, luminous crown" },
      { label: "Ideal climate", value: "Hot, dry summers" },
      { label: "Fruit", value: "Pale gold, soft, crystalline sweet" },
    ],
    features: [
      {
        key: "sweet",
        title: "Signature Sweetness",
        text: "The melting, sugar-soft texture that made Sukkari a household name.",
      },
      {
        key: "crown",
        title: "Luminous Crown",
        text: "A bright, symmetrical crown that reads immaculate from every angle.",
      },
      {
        key: "fruit",
        title: "Generous Setting",
        text: "Crowns set generous bunches of pale-gold fruit each season.",
      },
      {
        key: "sun",
        title: "Sun-Loving",
        text: "Full desert light perfects the pale-gold colour of the fruit.",
      },
      {
        key: "water",
        title: "Water-Wise",
        text: "Established palms thrive on deep, well-spaced watering.",
      },
      {
        key: "shade",
        title: "Cool, Soft Shade",
        text: "Fine leaflets filter the light into a gentle, moving shade pattern.",
      },
    ],
    appearance: [
      { label: "Trunk", value: "Upright, cleanly patterned", placeholder: false },
      { label: "Fronds", value: "Bright green with fine, soft leaflets", placeholder: false },
      { label: "Crown", value: "Luminous, symmetrical dome", placeholder: false },
      { label: "Fruit", value: "Pale-golden soft dates with crystalline sweetness", placeholder: false },
      { label: "Height on purchase", value: "To be confirmed with our team per specimen", placeholder: true },
      { label: "Age & certification", value: "To be confirmed with our team per specimen", placeholder: true },
    ],
    applications: [
      {
        image: villaEntrance,
        title: "Palace & Statement Entrances",
        text: "A connoisseur's palm for arrivals that deserve a signature.",
      },
      {
        image: villaPool,
        title: "Resort Landscapes",
        text: "Bright crowns and soft shade beside pools and terraces.",
      },
      {
        image: gardenEvent,
        title: "Hospitality Gardens",
        text: "The variety guests will ask about — sweetness with a story.",
      },
    ],
    careNote:
      "Sukkari rewards consistency: regular feeding and steady moisture through fruiting season produce its best golden colour.",
  },
  {
    slug: "ajwa",
    name: "Ajwa Date Palm",
    latin: "Phoenix dactylifera 'Ajwa'",
    epithet: "The Noble One",
    card: {
      src: "/images/ajwa-palm.webp",
      alt: "Stately dark-trunked Ajwa date palm with deep brown-black date clusters",
    },
    short:
      "A dignified, dark-fruited variety of revered standing — soft, fine-textured dates and a composed, elegant presence.",
    intro: [
      "Ajwa holds a place of honour among the world's dates — a soft, dark, delicately fine-textured fruit with a heritage centuries deep. The palm carries itself accordingly: composed, dignified and quietly magnificent.",
      "True-to-type Ajwa specimens are among the most sought-after palms we offer, and each is selected with particular care.",
    ],
    quickFacts: [
      { label: "Light", value: "Full sun" },
      { label: "Habit", value: "Composed & dignified" },
      { label: "Climate", value: "Born for arid heat" },
      { label: "Fruit", value: "Deep brown-black, soft & fine" },
    ],
    gallery: [
      {
        src: "/images/ajwa-palm.webp",
        alt: "Stately dark-trunked Ajwa date palm with deep brown-black date clusters",
        title: "The Specimen",
        note: "Dignified presence",
      },
      {
        src: datesRed.src,
        alt: "Vivid dark date clusters glowing against the sky",
        title: "Deep Colour",
        note: "The signature dark fruit",
      },
      {
        src: gardenEvent.src,
        alt: "Elegant garden gathering beneath date palm canopies",
        title: "Courtyard Company",
        note: "Quiet dignity in gatherings",
      },
      {
        src: villaGarden.src,
        alt: "Mature date palm beside a private villa pool",
        title: "Private Sanctuaries",
        note: "Presence without noise",
      },
      {
        src: plantation.src,
        alt: "Rows of cultivated date palm trees at a plantation",
        title: "The Nursery Rows",
        note: "Selected with particular care",
      },
    ],
    overview: [
      "Ajwa is the connoisseur's date — soft, dark-skinned and finely textured, with a flavour profile regarded as singular. Its standing gives any garden a sense of heritage and occasion.",
      "As a tree it is elegant and restrained: a tidy crown, a composed trunk and fruit that hangs like dark silk. General variety information is shown here — specimen specifics are confirmed with our team at the time of enquiry.",
    ],
    quickInfo: [
      { label: "Origin", value: "Revered Gulf & Madinah heritage" },
      { label: "Growth habit", value: "Composed, elegant crown" },
      { label: "Ideal climate", value: "Hot, dry summers" },
      { label: "Fruit", value: "Dark brown-black, soft, fine-textured" },
    ],
    features: [
      {
        key: "heritage",
        title: "Revered Heritage",
        text: "A variety whose name alone carries centuries of esteem.",
      },
      {
        key: "fruit",
        title: "Fine-Textured Fruit",
        text: "Soft, dark dates with a delicacy connoisseurs recognise instantly.",
      },
      {
        key: "grace",
        title: "Composed Elegance",
        text: "A restrained, tidy crown that brings calm order to its setting.",
      },
      {
        key: "sun",
        title: "Sun-Loving",
        text: "Full light suits it best, deepening the colour of the fruit.",
      },
      {
        key: "water",
        title: "Water-Wise",
        text: "A resilient desert constitution beneath the refinement.",
      },
      {
        key: "shade",
        title: "Gentle Screening",
        text: "Layered fronds soften walls and boundaries with natural grace.",
      },
    ],
    appearance: [
      { label: "Trunk", value: "Composed, cleanly textured, upright", placeholder: false },
      { label: "Fronds", value: "Deep green, tidy pinnate fronds", placeholder: false },
      { label: "Crown", value: "Restrained, elegant dome", placeholder: false },
      { label: "Fruit", value: "Dark brown-black soft dates, fine texture", placeholder: false },
      { label: "Height on purchase", value: "To be confirmed with our team per specimen", placeholder: true },
      { label: "Age & certification", value: "To be confirmed with our team per specimen", placeholder: true },
    ],
    applications: [
      {
        image: gardenEvent,
        title: "Courtyards of Reflection",
        text: "A palm whose heritage invites quiet appreciation.",
      },
      {
        image: parkWalk,
        title: "Cultural & Civic Spaces",
        text: "Dignity and scale for museums, mosques and civic landscapes.",
      },
      {
        image: villaGarden,
        title: "Private Sanctuaries",
        text: "For gardens where provenance matters as much as beauty.",
      },
    ],
    careNote:
      "Give Ajwa room and light; its best form develops when the crown can breathe — an annual tidy keeps the dignity intact.",
  },
];

export const CARE_STEPS = [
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
] as const;

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(slug: string, count = 3): Product[] {
  const idx = PRODUCTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return PRODUCTS.slice(0, count);
  const rotated = [...PRODUCTS.slice(idx + 1), ...PRODUCTS.slice(0, idx)];
  return rotated.slice(0, count);
}
