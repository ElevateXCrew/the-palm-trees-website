/* ------------------------------------------------------------------ */
/*  Journal — demo blog articles. All copy is editable demo content.   */
/* ------------------------------------------------------------------ */

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "quote"; text: string; cite?: string }
  | { type: "list"; items: string[] };

export interface Post {
  slug: string;
  title: string;
  category: string;
  date: string; // display date
  readTime: string;
  excerpt: string;
  image: { src: string; alt: string };
  author: { name: string; role: string };
  featured?: boolean;
  blocks: BlogBlock[];
}

export const POSTS: Post[] = [
  {
    slug: "a-field-guide-to-date-palm-varieties",
    title: "A Field Guide to the Great Date Palm Varieties",
    category: "Varieties",
    date: "18 November 2025",
    readTime: "6 min read",
    excerpt:
      "Medjool, Deglet Noor, Barhi, Khalas, Sukkari, Ajwa — six celebrated varieties, six distinct characters. Learn how to tell them apart and which belongs in your landscape.",
    image: {
      src: "/images/blog-varieties.webp",
      alt: "Assortment of premium date varieties arranged on marble with palm leaves",
    },
    author: { name: "The Palm Trees Editorial Desk", role: "Palm Specialists" },
    featured: true,
    blocks: [
      {
        type: "p",
        text: "Ask ten people to picture a date palm and you will get the same image: a tall trunk, a fountain of feathered fronds, clusters of fruit against the sky. But among growers and connoisseurs, the date palm is not one tree — it is a family of varieties as distinct as grape cultivars in a fine cellar.",
      },
      {
        type: "p",
        text: "Each variety carries its own trunk character, crown habit, fruit texture and flavour. Choosing between them is less a horticultural decision than an aesthetic and personal one. Here is our field guide to the six varieties we cultivate and love.",
      },
      { type: "h2", text: "Medjool — the King of Dates" },
      {
        type: "p",
        text: "The Medjool is the great presence in the room. Its trunk is broad, its crown generous, and its fruit — large, soft and deeply caramel — is the benchmark by which all other dates are judged. In the landscape it delivers instant grandeur, which is why it anchors so many of Dubai's most admired gardens.",
      },
      { type: "h2", text: "Deglet Noor — the Queen of Dates" },
      {
        type: "p",
        text: "Where Medjool is bold, Deglet Noor is luminous. Its name — 'date of light' — describes the way sunlight passes through its slender, translucent golden fruit. The palm is more slender and reserved, ideal for avenues, colonnades and gardens where grace matters more than mass.",
      },
      { type: "h2", text: "Barhi, Khalas & Sukkari — the beloved trio" },
      {
        type: "p",
        text: "Barhi is the generous one: round golden fruit enjoyed crisp at the yellow stage and syrup-soft at ripeness. Khalas is the balanced classic of the Gulf — warm, caramel-brown and endlessly dependable. Sukkari is the sweet one, its pale-gold fruit dissolving on the tongue like sugar.",
      },
      { type: "h2", text: "Ajwa — the noble one" },
      {
        type: "p",
        text: "Dark, soft and fine-textured, Ajwa holds a heritage few varieties can match. In the garden it brings a composed, dignified presence — a palm for spaces designed for quiet appreciation.",
      },
      {
        type: "quote",
        text: "Choosing a variety is choosing a character. The right palm should feel inevitable in its setting — as if the garden had been waiting for it.",
        cite: "A field note from The Palm Trees",
      },
      {
        type: "p",
        text: "Our specialists walk every row with clients, matching variety to soil, light and ambition. Visit the collection pages to explore each variety in depth, or contact us to arrange a walk through the nursery.",
      },
    ],
  },
  {
    slug: "caring-for-date-palms-in-the-uae-climate",
    title: "Caring for Date Palms in the UAE Climate",
    category: "Care & Growing",
    date: "4 November 2025",
    readTime: "5 min read",
    excerpt:
      "Deep watering, seasonal feeding and a clean crown: the simple rituals that keep date palms thriving through the UAE's toughest months.",
    image: {
      src: "/images/blog-care.webp",
      alt: "Gardener mulching the base of a young date palm in golden morning light",
    },
    author: { name: "The Palm Trees Editorial Desk", role: "Palm Specialists" },
    blocks: [
      {
        type: "p",
        text: "The date palm has survived deserts for millennia — but 'survives' and 'thrives beautifully' are separated by a handful of habits. The good news: none of them are complicated.",
      },
      { type: "h2", text: "Water deeply, not often" },
      {
        type: "p",
        text: "The most common mistake is shallow, frequent watering. Date palms respond far better to deep, well-spaced irrigation that encourages roots downward. While a palm is establishing, keep the root zone consistently moist; once mature, its drought tolerance is remarkable.",
      },
      { type: "h2", text: "Feed through the growing season" },
      {
        type: "p",
        text: "A balanced, slow-release feed through the warm months keeps fronds deep green and fruit generous. Watch the oldest fronds: pale or yellowing older growth is often the first sign that feeding rhythm needs adjustment.",
      },
      { type: "h2", text: "Keep the crown clean" },
      {
        type: "p",
        text: "Removing dried fronds and spent fruit stalks does more than tidy the silhouette. A clean crown breathes better, dries faster after rain or irrigation, and presents the symmetrical form that makes the date palm an architectural statement.",
      },
      {
        type: "list",
        items: [
          "Plant in full sun with free-draining soil and generous spacing",
          "Water deeply and less frequently rather than little and often",
          "Feed with a balanced slow-release fertiliser through the growing season",
          "Prune dried fronds and old fruit stalks at least once a year",
          "Watch new spear growth — it is the best early indicator of palm health",
        ],
      },
      {
        type: "quote",
        text: "A date palm asks for rhythm, not effort. Ten minutes of attention each month is worth more than a weekend of heroic intervention.",
      },
      {
        type: "p",
        text: "Every purchase from The Palm Trees includes a tailored care plan, and our after-care team remains available long after planting — from seasonal feeding schedules to crown maintenance.",
      },
    ],
  },
  {
    slug: "designing-with-palms-the-dubai-landscape-aesthetic",
    title: "Designing with Palms: The Dubai Landscape Aesthetic",
    category: "Landscaping",
    date: "21 October 2025",
    readTime: "7 min read",
    excerpt:
      "Rhythm, silhouette and shadow — how the date palm became the defining vertical of Dubai's gardens, and how to use it with intention.",
    image: {
      src: "/images/blog-landscaping.webp",
      alt: "Modern Dubai villa landscape with rows of date palms and geometric paving",
    },
    author: { name: "The Palm Trees Editorial Desk", role: "Palm Specialists" },
    blocks: [
      {
        type: "p",
        text: "There is a moment on almost every beautiful street in Dubai when the sky opens between two date palms and the whole city seems to arrange itself around that vertical. The palm is not decoration here — it is structure.",
      },
      { type: "h2", text: "The single specimen: a full stop for the eye" },
      {
        type: "p",
        text: "One magnificent palm, placed where a lawn meets a pool or where an axis meets a wall, works like punctuation. It stops the eye and gives the composition a centre of gravity. Variety matters: the bold trunk of a Medjool reads differently from the slender line of a Deglet Noor.",
      },
      { type: "h2", text: "The avenue: rhythm and repetition" },
      {
        type: "p",
        text: "Palms in rhythm — evenly spaced, evenly sized — are one of the oldest landscape devices in the region and still the most powerful. A driveway of regular palms turns arrival into ceremony; a park walk lined with crowns turns an afternoon stroll into an occasion.",
      },
      { type: "h2", text: "The grove: shade as a room" },
      {
        type: "p",
        text: "Group palms loosely and the canopy becomes a ceiling — a soft, shifting room of dappled light beneath which evenings, gatherings and quiet mornings all seem to happen. This is the date palm's most luxurious gift: not fruit, but atmosphere.",
      },
      {
        type: "quote",
        text: "Design with the shadow, not just the tree. The palm's real material is the light that falls through it.",
      },
      {
        type: "p",
        text: "Whatever the composition, begin with the end in mind: silhouette against sky by day, and by night, the crown catching uplight like a chandelier. Our team regularly collaborates with landscape architects on species selection and placement — a service we are always glad to extend.",
      },
    ],
  },
  {
    slug: "from-blossom-to-harvest-the-life-of-a-date",
    title: "From Blossom to Harvest: The Life of a Date",
    category: "Harvest & Fruit",
    date: "7 October 2025",
    readTime: "6 min read",
    excerpt:
      "A season in the crown: how a date forms, ripens and reaches the table — and why each stage has its own name and its own devotees.",
    image: {
      src: "/images/blog-life-cycle.webp",
      alt: "Date palm blossom strands and young green fruit setting beneath the fronds",
    },
    author: { name: "The Palm Trees Editorial Desk", role: "Palm Specialists" },
    blocks: [
      {
        type: "p",
        text: "Long before a date reaches a table, it lives through a season of transformations — each with its own Arabic name, and each with its own devotees. To follow a date from blossom to harvest is to watch the desert write its sweetest chapter.",
      },
      { type: "h2", text: "Hababouk — the first days" },
      {
        type: "p",
        text: "After pollination, the fruit begins as tiny, weightless beads — the hababouk stage. The crown at this time is fragrant and busy, the branches heavy with unformed promise.",
      },
      { type: "h2", text: "Khalal — crisp and golden" },
      {
        type: "p",
        text: "By early summer the fruit has grown to full size but remains firm and golden or red according to variety. This is the khalal stage, beloved for its crisp, faintly sweet character — the moment when Barhi in particular is eaten straight from the crown.",
      },
      { type: "h2", text: "Rutab and tamar — softening into sweetness" },
      {
        type: "p",
        text: "As the season deepens, sugars concentrate and the flesh softens — rutab, the freshly soft stage. Fully matured and dried, the fruit becomes tamar: the rich, enduring date of pantries and celebrations.",
      },
      {
        type: "list",
        items: [
          "Hababouk — newly set fruit, small and pale",
          "Khalal — full-sized, crisp, golden or red",
          "Rutab — soft, freshly ripe, delicate",
          "Tamar — fully matured, rich and enduring",
        ],
      },
      {
        type: "quote",
        text: "A date palm does not rush. It offers its fruit in four acts, and the audience returns for every one.",
      },
      {
        type: "p",
        text: "Varieties differ in where they shine: Barhi is legendary at khalal, Sukkari at rutab, Medjool and Ajwa at tamar. Choosing a variety is choosing the stage you love most.",
      },
    ],
  },
  {
    slug: "built-for-the-desert-why-date-palms-thrive",
    title: "Built for the Desert: Why the Date Palm Thrives Where Others Fade",
    category: "Natural Beauty",
    date: "23 September 2025",
    readTime: "5 min read",
    excerpt:
      "Fronds that feather the wind, roots that seek deep water, a body built of sun — the quiet engineering behind the desert's most elegant survivor.",
    image: {
      src: "/images/blog-resilience.webp",
      alt: "Date palm trees standing among desert sand dunes under a vast blue sky",
    },
    author: { name: "The Palm Trees Editorial Desk", role: "Palm Specialists" },
    blocks: [
      {
        type: "p",
        text: "In the height of a UAE summer, when other trees fold their leaves and wait, the date palm barely notices. Its elegance is not a fragile thing — it is the visible surface of a deeply practical design.",
      },
      { type: "h2", text: "A frond that feathers the wind" },
      {
        type: "p",
        text: "Each pinnate frond is built like a feather: a central spine with fine leaflets that separate and flex in the wind. Instead of fighting a storm, the crown lets the wind pass through it — which is why a palm stands where a broad-canopied tree would be stripped.",
      },
      { type: "h2", text: "Roots that go looking for water" },
      {
        type: "p",
        text: "Date palm roots travel deep and wide in search of moisture, anchoring the tall trunk and feeding it from reserves other trees cannot reach. Once established, the palm's drought tolerance is less a feature than a philosophy.",
      },
      { type: "h2", text: "A body built of sun" },
      {
        type: "p",
        text: "The trunk itself is not wood as most trees know it — it is a dense fibrous column wrapped in the bases of retired fronds, insulating the living core against heat and cold alike. The signature diamond texture you see is engineering you can touch.",
      },
      {
        type: "quote",
        text: "The date palm did not learn to survive the desert by accident. Every line of it is an answer to a question the desert asked.",
      },
      {
        type: "p",
        text: "This is the deeper luxury of the date palm: beauty that does not need to be protected from the place it lives in. It belongs here — and it makes wherever it stands feel like it belongs to you.",
      },
    ],
  },
  {
    slug: "five-ways-palms-transform-a-garden",
    title: "Five Ways Palms Transform a Garden",
    category: "Landscaping",
    date: "9 September 2025",
    readTime: "4 min read",
    excerpt:
      "Instant scale, moving shade, evening silhouette, a sense of place and a season of golden fruit — five returns on a single planting decision.",
    image: {
      src: "/images/blog-garden-transform.webp",
      alt: "Luxury garden pathway lined with tall date palms leading to an elegant residence",
    },
    author: { name: "The Palm Trees Editorial Desk", role: "Palm Specialists" },
    featured: false,
    blocks: [
      {
        type: "p",
        text: "Some plantings fill a garden. A date palm changes what the garden is. Here are the five transformations our clients mention most, in the weeks after their first palm is planted.",
      },
      { type: "h2", text: "1. Instant scale" },
      {
        type: "p",
        text: "No other tree delivers height and presence so immediately. A single specimen turns a flat plot into a composed space with a skyline — the fastest route from 'new build' to 'established estate'.",
      },
      { type: "h2", text: "2. Shade that moves" },
      {
        type: "p",
        text: "The date palm's canopy is not a fixed umbrella but a living lattice. Its shade shifts with the sun, cooling terraces in patterns that change through the day — a garden that never looks the same twice.",
      },
      { type: "h2", text: "3. An evening silhouette" },
      {
        type: "p",
        text: "At dusk the crown becomes calligraphy against the sky, and with subtle uplighting it becomes the garden's centrepiece after dark. Few investments improve a property's night-time presence as completely.",
      },
      { type: "h2", text: "4. A sense of place" },
      {
        type: "p",
        text: "The date palm says 'here' in a way few plants can. In the Gulf it is belonging itself — which is why gardens anchored by palms feel complete the day they are planted.",
      },
      { type: "h2", text: "5. A season of golden fruit" },
      {
        type: "p",
        text: "And then, each year, the harvest: clusters that ripen from gold to amber beneath the crown. Whether or not you count the kilograms, the season itself becomes an event the household looks forward to.",
      },
      {
        type: "p",
        text: "Explore the collection to see which variety suits your space — or visit the nursery and let the palms make the argument themselves.",
      },
    ],
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}

export function getRelatedPosts(slug: string, count = 2): Post[] {
  const idx = POSTS.findIndex((p) => p.slug === slug);
  if (idx === -1) return POSTS.slice(0, count);
  const rotated = [...POSTS.slice(idx + 1), ...POSTS.slice(0, idx)];
  return rotated.slice(0, count);
}
