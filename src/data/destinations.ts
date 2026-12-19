import { images } from "../config/images";
import type { Destination } from "../types/destination";

// ========================================
// HOMEPAGE FEATURED DESTINATIONS
// ========================================

export const featuredDestinations = [
  {
    id: 1,
    slug: "africa",
    name: "Africa",
    subtitle: "Into the wild",
    description:
      "Untamed landscapes, extraordinary wildlife and unforgettable encounters.",
    image: images.destinations.africa,
    position: "center",
    highlights: "Wildlife · Safari · Wilderness",
  },

  {
    id: 2,
    slug: "asia",
    name: "Asia",
    subtitle: "Beyond the familiar",
    description:
      "Ancient cultures, breathtaking landscapes and remarkable discoveries.",
    image: images.destinations.asia,
    position: "center",
    highlights: "Culture · Nature · Adventure",
  },

  {
    id: 3,
    slug: "europe",
    name: "Europe",
    subtitle: "Timeless discovery",
    description:
      "Alpine escapes, historic towns and journeys through timeless landscapes.",
    image: images.destinations.europe,
    position: "center",
    highlights: "Mountains · Heritage · Exploration",
  },

  {
    id: 4,
    slug: "island-escapes",
    name: "Island Escapes",
    subtitle: "A world away",
    description:
      "Secluded shores, turquoise waters and the luxury of slowing down.",
    image: images.destinations.islands,
    position: "center",
    highlights: "Beaches · Retreats · Relaxation",
  },
];

// ========================================
// DESTINATION PAGE FILTERS
// ========================================

export const destinationRegions = [
  "All Destinations",
  "Africa",
  "Asia",
  "Europe",
  "Islands",
] as const;

// ========================================
// INDIVIDUAL DESTINATIONS
// ========================================

export const destinations: Destination[] = [
  // ======================================
  // 01 — TANZANIA
  // ======================================

  {
    id: 1,
    slug: "tanzania",
    name: "Tanzania",
    country: "Tanzania",
    region: "Africa",

    tagline: "Into the heart of the wild.",

    description:
      "Witness extraordinary wildlife, endless savannahs and the untouched beauty of East Africa.",

    overview:
      "From the vast plains of the Serengeti to the dramatic landscapes of the Ngorongoro Crater, Tanzania offers remarkable encounters with nature. Discover wildlife, local cultures and extraordinary wilderness experiences.",

    image: images.destinationPages.tanzania,
    position: "center",

    bestTime: "June – October",
    idealDuration: "7–12 Days",

    experiences: [
      "Wildlife Safari",
      "Cultural Encounters",
      "Luxury Camps",
    ],

    highlights: [
      "Serengeti National Park",
      "Ngorongoro Crater",
      "Mount Kilimanjaro",
      "Zanzibar",
    ],

    featured: true,

    // Explorer's Atlas

    coordinates: [34.89, -6.37],
    coordinateLabel: "6.37° S / 34.89° E",
    mapLabel: "Tanzania",
    continent: "Africa",
  },

  // ======================================
  // 02 — BALI
  // ======================================

  {
    id: 2,
    slug: "bali",
    name: "Bali",
    country: "Indonesia",
    region: "Asia",

    tagline: "An island of endless discovery.",

    description:
      "Explore ancient temples, lush rice terraces, tropical landscapes and tranquil retreats.",

    overview:
      "Bali brings together spirituality, natural beauty and vibrant traditions. From the peaceful landscapes of Ubud to secluded beaches and traditional villages, the island offers experiences for both adventure and relaxation.",

    image: images.destinationPages.bali,
    position: "center",

    bestTime: "April – October",
    idealDuration: "6–10 Days",

    experiences: [
      "Cultural Exploration",
      "Wellness Retreats",
      "Nature Walks",
    ],

    highlights: [
      "Ubud",
      "Tegallalang Rice Terraces",
      "Uluwatu Temple",
      "Nusa Penida",
    ],

    featured: true,

    // Explorer's Atlas

    coordinates: [115.19, -8.41],
    coordinateLabel: "8.41° S / 115.19° E",
    mapLabel: "Bali",
    continent: "Asia",
  },

  // ======================================
  // 03 — SWITZERLAND
  // ======================================

  {
    id: 3,
    slug: "switzerland",
    name: "Switzerland",
    country: "Switzerland",
    region: "Europe",

    tagline: "Beyond the mountain peaks.",

    description:
      "Discover alpine villages, pristine lakes and some of Europe's most spectacular mountain landscapes.",

    overview:
      "Switzerland is a destination defined by extraordinary alpine scenery, scenic railway journeys and picturesque villages. Explore mountain trails, crystal-clear lakes and peaceful countryside retreats.",

    image: images.destinationPages.switzerland,
    position: "center",

    bestTime: "June – September",
    idealDuration: "7–10 Days",

    experiences: [
      "Mountain Adventures",
      "Scenic Rail Journeys",
      "Luxury Retreats",
    ],

    highlights: [
      "Zermatt",
      "Interlaken",
      "Lucerne",
      "Jungfrau Region",
    ],

    featured: true,

    // Explorer's Atlas

    coordinates: [8.23, 46.82],
    coordinateLabel: "46.82° N / 8.23° E",
    mapLabel: "Switzerland",
    continent: "Europe",
  },

  // ======================================
  // 04 — MALDIVES
  // ======================================

  {
    id: 4,
    slug: "maldives",
    name: "Maldives",
    country: "Maldives",
    region: "Islands",

    tagline: "A world away from everything.",

    description:
      "Escape to turquoise lagoons, secluded islands and peaceful oceanfront retreats.",

    overview:
      "The Maldives offers a slower rhythm of travel, with coral islands, clear tropical waters and secluded resorts. Discover vibrant marine life, peaceful beaches and exceptional island experiences.",

    image: images.destinationPages.maldives,
    position: "center",

    bestTime: "November – April",
    idealDuration: "5–8 Days",

    experiences: [
      "Island Retreats",
      "Snorkelling",
      "Ocean Adventures",
    ],

    highlights: [
      "Baa Atoll",
      "North Malé Atoll",
      "Coral Reefs",
      "Private Island Retreats",
    ],

    featured: true,

    // Explorer's Atlas

    coordinates: [73.51, 4.17],
    coordinateLabel: "4.17° N / 73.51° E",
    mapLabel: "Maldives",
    continent: "Asia",
  },

  // ======================================
  // 05 — NEPAL
  // ======================================

  {
    id: 5,
    slug: "nepal",
    name: "Nepal",
    country: "Nepal",
    region: "Asia",

    tagline: "Where mountains meet the soul.",

    description:
      "Journey through Himalayan landscapes, ancient monasteries and remote mountain villages.",

    overview:
      "Nepal offers an extraordinary combination of Himalayan adventure, cultural heritage and meaningful encounters. Discover mountain trails, traditional settlements and historic cities surrounded by dramatic landscapes.",

    image: images.destinationPages.nepal,
    position: "center",

    bestTime: "March – May, October – November",
    idealDuration: "8–14 Days",

    experiences: [
      "Trekking",
      "Cultural Exploration",
      "Mountain Adventures",
    ],

    highlights: [
      "Kathmandu Valley",
      "Pokhara",
      "Annapurna Region",
      "Everest Region",
    ],

    featured: false,

    // Explorer's Atlas

    coordinates: [84.12, 28.39],
    coordinateLabel: "28.39° N / 84.12° E",
    mapLabel: "Nepal",
    continent: "Asia",
  },

  // ======================================
  // 06 — ITALY
  // ======================================

  {
    id: 6,
    slug: "italy",
    name: "Italy",
    country: "Italy",
    region: "Europe",

    tagline: "The beauty of timeless living.",

    description:
      "Experience historic cities, coastal villages, extraordinary cuisine and picturesque countryside.",

    overview:
      "Italy invites travellers to explore centuries of art, architecture and culture. Discover coastal landscapes, historic towns, beautiful vineyards and regional culinary traditions.",

    image: images.destinationPages.italy,
    position: "center",

    bestTime: "April – June, September – October",
    idealDuration: "8–12 Days",

    experiences: [
      "Cultural Journeys",
      "Culinary Experiences",
      "Coastal Escapes",
    ],

    highlights: [
      "Tuscany",
      "Amalfi Coast",
      "Rome",
      "Cinque Terre",
    ],

    featured: false,

    // Explorer's Atlas

    coordinates: [12.57, 41.87],
    coordinateLabel: "41.87° N / 12.57° E",
    mapLabel: "Italy",
    continent: "Europe",
  },

  // ======================================
  // 07 — KENYA
  // ======================================

  {
    id: 7,
    slug: "kenya",
    name: "Kenya",
    country: "Kenya",
    region: "Africa",

    tagline: "Adventure in its purest form.",

    description:
      "Explore remarkable wildlife reserves, expansive grasslands and authentic wilderness experiences.",

    overview:
      "Kenya is home to remarkable wildlife, diverse landscapes and rich cultural traditions. Discover savannah ecosystems, scenic lakes and unforgettable encounters with nature.",

    image: images.destinationPages.kenya,
    position: "center",

    bestTime: "July – October",
    idealDuration: "7–10 Days",

    experiences: [
      "Wildlife Safari",
      "Photography",
      "Cultural Encounters",
    ],

    highlights: [
      "Maasai Mara",
      "Amboseli",
      "Lake Nakuru",
      "Samburu",
    ],

    featured: false,

    // Explorer's Atlas

    coordinates: [37.91, -0.02],
    coordinateLabel: "0.02° S / 37.91° E",
    mapLabel: "Kenya",
    continent: "Africa",
  },

  // ======================================
  // 08 — THAILAND
  // ======================================

  {
    id: 8,
    slug: "thailand",
    name: "Thailand",
    country: "Thailand",
    region: "Asia",

    tagline: "Discover a different rhythm.",

    description:
      "Discover tropical islands, vibrant cities, traditional temples and lush northern landscapes.",

    overview:
      "Thailand combines remarkable cultural heritage with tropical beauty and memorable cuisine. From northern mountain landscapes to southern beaches, the country offers diverse and rewarding travel experiences.",

    image: images.destinationPages.thailand,
    position: "center",

    bestTime: "November – February",
    idealDuration: "7–12 Days",

    experiences: [
      "Island Adventures",
      "Food Experiences",
      "Cultural Exploration",
    ],

    highlights: [
      "Chiang Mai",
      "Bangkok",
      "Krabi",
      "Phuket",
    ],

    featured: false,

    // Explorer's Atlas

    coordinates: [100.99, 15.87],
    coordinateLabel: "15.87° N / 100.99° E",
    mapLabel: "Thailand",
    continent: "Asia",
  },

  // ======================================
  // 09 — ICELAND
  // ======================================

  {
    id: 9,
    slug: "iceland",
    name: "Iceland",
    country: "Iceland",
    region: "Europe",

    tagline: "At the edge of the extraordinary.",

    description:
      "Discover dramatic waterfalls, volcanic landscapes, glaciers and extraordinary natural wonders.",

    overview:
      "Iceland is a land shaped by powerful natural forces. Explore volcanic terrain, vast glaciers, geothermal landscapes and dramatic coastlines through unforgettable scenic journeys.",

    image: images.destinationPages.iceland,
    position: "center",

    bestTime: "June – September",
    idealDuration: "7–10 Days",

    experiences: [
      "Road Trips",
      "Glacier Adventures",
      "Nature Photography",
    ],

    highlights: [
      "Golden Circle",
      "South Coast",
      "Jökulsárlón",
      "Snæfellsnes Peninsula",
    ],

    featured: false,

    // Explorer's Atlas

    coordinates: [-19.02, 64.96],
    coordinateLabel: "64.96° N / 19.02° W",
    mapLabel: "Iceland",
    continent: "Europe",
  },
];

// ========================================
// EXISTING DESTINATION HELPER FUNCTIONS
// ========================================

export function getDestinationBySlug(slug: string) {
  return destinations.find(
    (destination) => destination.slug === slug
  );
}

export function getDestinationsByRegion(
  region: Destination["region"]
) {
  return destinations.filter(
    (destination) => destination.region === region
  );
}

export function getFeaturedDestinations() {
  return destinations.filter(
    (destination) => destination.featured
  );
}

// ========================================
// EXPLORER'S ATLAS HELPER FUNCTIONS
// ========================================

// Get all destinations with valid coordinates

export function getAtlasDestinations() {
  return destinations.filter(
    (destination) =>
      destination.coordinates !== undefined
  );
}

// Get a specific destination by ID

export function getAtlasDestinationById(
  id: number
) {
  return destinations.find(
    (destination) => destination.id === id
  );
}

// Filter atlas destinations by region

export function getAtlasDestinationsByRegion(
  region: Destination["region"] | "All Destinations"
) {
  const atlasDestinations = getAtlasDestinations();

  if (region === "All Destinations") {
    return atlasDestinations;
  }

  return atlasDestinations.filter(
    (destination) => destination.region === region
  );
}