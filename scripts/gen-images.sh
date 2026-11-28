#!/bin/bash
# Batch generation of demo photography for the Nakhla site extension.
set -u
DIR="/home/z/my-project/public/images"
mkdir -p "$DIR"

gen() {
  local name="$1"; local size="$2"; local prompt="$3"
  if [ -s "$DIR/$name" ]; then echo "SKIP $name (exists)"; return 0; fi
  for attempt in 1 2 3; do
    echo "GEN $name (attempt $attempt)"
    if z-ai image -p "$prompt" -o "$DIR/$name" -s "$size"; then
      if [ -s "$DIR/$name" ]; then echo "OK $name"; return 0; fi
    fi
    sleep 3
  done
  echo "FAIL $name"
}

# ---- Six product varieties (portrait 864x1152) ----
gen "medjool-palm.png" "864x1152" "Photorealistic photograph of a majestic mature Medjool date palm tree, thick textured trunk, dense crown of arching deep-green fronds, manicured luxury villa garden in Dubai, warm golden hour light, premium botanical photography, high quality, detailed, no people, no text"
gen "deglet-noor-palm.png" "864x1152" "Photorealistic photograph of an elegant slender Deglet Noor date palm with graceful arching fronds and clusters of translucent golden-amber dates hanging beneath the crown, bright desert nursery backdrop, soft morning light, premium botanical photography, high quality, no people, no text"
gen "barhi-palm.png" "864x1152" "Photorealistic photograph of a date palm tree with heavy clusters of round golden-yellow fresh dates hanging among vivid green fronds, sunny subtropical garden, clear sky, premium botanical photography, high quality, detailed, no people, no text"
gen "khalas-palm.png" "864x1152" "Photorealistic photograph of a date palm with dense clusters of glossy amber-brown ripe dates among feathery green fronds, warm desert light, sandstone wall in background, premium botanical photography, high quality, no people, no text"
gen "sukkari-palm.png" "864x1152" "Photorealistic photograph of a healthy date palm with generous clusters of soft golden dates beneath a symmetrical crown of bright green fronds, elegant palace-style garden with stone paving, golden hour, premium botanical photography, high quality, no people, no text"
gen "ajwa-palm.png" "864x1152" "Photorealistic photograph of a stately dark-trunked date palm with clusters of deep brown-black soft dates, dignified silhouette, soft dusk light, minimal courtyard background, premium botanical photography, high quality, no people, no text"

# ---- Gallery additions ----
gen "palm-trunk-texture.png" "864x1152" "Photorealistic close-up photograph of date palm trunk bark texture, diamond pattern of trimmed frond bases, warm side light, rich brown and gold tones, premium botanical photography, high quality, detailed, no text"
gen "palm-canopy-lookup.png" "864x1152" "Photorealistic photograph looking straight up through the crown of a date palm, radiating green fronds against bright blue sky, gentle sun flare through leaves, premium photography, high quality, no text"
gen "desert-oasis.png" "1344x768" "Photorealistic photograph of a tranquil desert oasis with a grove of date palm trees reflected in still water, soft dusk light, sand dunes in the background, premium landscape photography, high quality, no people, no text"
gen "palm-silhouette-sunset.png" "1344x768" "Photorealistic photograph of date palm silhouettes against a glowing orange and gold sunset sky, desert horizon, cinematic composition, premium landscape photography, high quality, no people, no text"
gen "seedling-pots.png" "1024x1024" "Photorealistic photograph of young date palm seedlings in black nursery pots arranged in neat rows on sandy ground, soft greenhouse light, shallow depth of field, premium botanical photography, high quality, no people, no text"
gen "date-harvest-hands.png" "864x1152" "Photorealistic photograph of cupped hands holding freshly harvested golden dates above a woven basket, blurred palm fronds in background, warm natural light, premium food photography, high quality, no faces, no text"

# ---- Blog covers (landscape 1344x768) ----
gen "blog-varieties.png" "1344x768" "Photorealistic overhead photograph of an assortment of premium date varieties from golden amber to deep brown, arranged on a marble surface with green palm leaves, editorial food photography, soft natural light, high quality, no text"
gen "blog-care.png" "1344x768" "Photorealistic photograph of a gardener seen from behind mulching the base of a young date palm in a desert garden, coiled watering hose nearby, golden morning light, premium lifestyle photography, high quality, no visible face, no text"
gen "blog-landscaping.png" "1344x768" "Photorealistic photograph of a modern Dubai villa landscape design with rows of date palms, clean geometric paving, sculptural desert plants, contemporary white architecture, golden hour, premium architectural photography, high quality, no people, no text"
gen "blog-life-cycle.png" "1344x768" "Photorealistic photograph of date palm blossom strands and young green fruit setting beneath the fronds, macro detail, soft sunlight filtering through leaves, premium botanical photography, high quality, no text"
gen "blog-resilience.png" "1344x768" "Photorealistic photograph of date palm trees standing among desert sand dunes under a vast clear blue sky, resilient arid landscape, dramatic light, premium landscape photography, high quality, no people, no text"
gen "blog-garden-transform.png" "1344x768" "Photorealistic photograph of a luxury garden pathway lined with tall date palms leading to an elegant residence, lush greenery, late afternoon light, premium landscape photography, high quality, no people, no text"

# ---- About page ----
gen "about-aerial-grove.png" "1344x768" "Photorealistic aerial drone photograph of neat rows of date palm trees in a large desert plantation, geometric green rows against golden sand, soft morning light, premium aerial photography, high quality, no text"
gen "about-horticulturist.png" "864x1152" "Photorealistic photograph of a horticulturist in a light linen shirt inspecting date palm fronds, seen from behind, sunlit nursery rows, warm earthy tones, premium documentary photography, high quality, no visible face, no text"

echo "ALL DONE"
