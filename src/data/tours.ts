import { journeyImages } from "../config/journey-images";

import type {
  Tour,
  JourneyCategory,
} from "../types/tour";
import { getItineraryBySlug } from "./itineraries";
import {
  getAccommodationBySlug,
} from "./accommodations";

// ========================================
// JOURNEY FILTER CATEGORIES
// ========================================

export const journeyCategories = [
  "All Journeys",
  "Wildlife",
  "Adventure",
  "Luxury",
  "Culture",
  "Wellness",
  "Exploration",
] as const;

export type JourneyFilterCategory =
  (typeof journeyCategories)[number];

export const journeyDurations = [
  {
    label: "All Durations",
    value: "all",
  },
  {
    label: "Up to 7 Days",
    value: "short",
  },
  {
    label: "8 – 10 Days",
    value: "medium",
  },
  {
    label: "11+ Days",
    value: "long",
  },
] as const;

export type JourneyDurationFilter =
  (typeof journeyDurations)[number]["value"];

// ========================================
// DEFAULT PACKAGE INFORMATION
// ========================================

const defaultInclusions = [
  "Accommodation as per the final itinerary",
  "Selected guided experiences",
  "Transfers specified in the itinerary",
  "Travel planning assistance",
];

const defaultExclusions = [
  "International flights",
  "Visa and entry fees",
  "Personal expenses",
  "Travel insurance",
  "Optional activities",
];

// ========================================
// JOURNEY DATA
// ========================================

export const tours: Tour[] = [

  // 01 — TANZANIA

  {
    id: 1,
    slug: "african-wilderness",

    title: "Into the African Wild",

    subtitle:
      "Where the wilderness writes its own story.",

    destination: "Tanzania",
    destinationSlug: "tanzania",
    country: "Tanzania",
    region: "Africa",

    category: "Wildlife",
    duration: 10,
    nights: 9,
    difficulty: "Easy",
    groupSize: "2–8 Travellers",
    bestTime: "June – October",

    description:
      "An extraordinary expedition through Tanzania's iconic wildlife reserves, sweeping savannas and remarkable natural landscapes.",

    overview:
      "Journey into the heart of East Africa, where vast grasslands meet dramatic volcanic landscapes. Discover the Serengeti, explore the Ngorongoro Crater and experience the extraordinary diversity of Tanzania's wilderness.",

    highlights: [
      "Serengeti wildlife safari",
      "Ngorongoro Crater exploration",
      "Tarangire National Park",
      "Wilderness lodge experiences",
      "Cultural encounters",
    ],

    image: journeyImages.tanzania.cover,
    heroImage: journeyImages.tanzania.hero,
    position: "center",

    gallery: [
      journeyImages.tanzania.cover,
      journeyImages.tanzania.wildlife,
      journeyImages.tanzania.wilderness,
    ],

    itinerary: getItineraryBySlug("african-wilderness"),

    route: [
      {
        name: "Arusha",
        coordinates: [36.68, -3.38],
      },
      {
        name: "Tarangire National Park",
        coordinates: [36.02, -4.01],
      },
      {
        name: "Ngorongoro",
        coordinates: [35.58, -3.18],
      },
      {
        name: "Serengeti",
        coordinates: [34.83, -2.33],
      },
    ],

    accommodation: getAccommodationBySlug("african-wilderness"),

    inclusions: defaultInclusions,
    exclusions: defaultExclusions,

    featured: true,
    signature: true,
    badge: "Signature Expedition",
  },

  // 02 — BALI

  {
    id: 2,
    slug: "the-island-within",

    title: "The Island Within",

    subtitle:
      "Discover a slower, more meaningful rhythm.",

    destination: "Bali",
    destinationSlug: "bali",
    country: "Indonesia",
    region: "Asia",

    category: "Wellness",
    duration: 8,
    nights: 7,
    difficulty: "Easy",
    groupSize: "2–6 Travellers",
    bestTime: "April – October",

    description:
      "A thoughtfully curated island escape through Bali's rice terraces, sacred temples and peaceful wellness retreats.",

    overview:
      "Discover Bali beyond its beaches. Wander through tropical landscapes, experience traditional Balinese culture and reconnect with yourself through peaceful retreats and meaningful local encounters.",

    highlights: [
      "Ubud cultural exploration",
      "Rice terrace walks",
      "Traditional Balinese wellness",
      "Uluwatu Temple",
      "Nusa Penida exploration",
    ],

    image: journeyImages.bali.cover,
    heroImage: journeyImages.bali.hero,
    position: "center",

    gallery: [
      journeyImages.bali.cover,
      journeyImages.bali.nature,
    ],

    itinerary: getItineraryBySlug("the-island-within"),

    route: [
      {
        name: "Denpasar",
        coordinates: [115.21, -8.65],
      },
      {
        name: "Ubud",
        coordinates: [115.26, -8.51],
      },
      {
        name: "Uluwatu",
        coordinates: [115.08, -8.83],
      },
      {
        name: "Nusa Penida",
        coordinates: [115.53, -8.73],
      },
    ],

    accommodation: getAccommodationBySlug("the-island-within"),

    inclusions: defaultInclusions,
    exclusions: defaultExclusions,

    featured: true,
    signature: true,
    badge: "Mindful Escape",
  },

  // 03 — SWITZERLAND

  {
    id: 3,
    slug: "beyond-the-alps",

    title: "Beyond the Alps",

    subtitle:
      "A journey above the ordinary.",

    destination: "Switzerland",
    destinationSlug: "switzerland",
    country: "Switzerland",
    region: "Europe",

    category: "Adventure",
    duration: 8,
    nights: 7,
    difficulty: "Moderate",
    groupSize: "2–8 Travellers",
    bestTime: "June – September",

    description:
      "Discover breathtaking alpine landscapes, scenic railway journeys and charming mountain villages.",

    overview:
      "Travel through the remarkable landscapes of Switzerland, from tranquil lakes and picturesque villages to dramatic mountain peaks. Experience the Alps through scenic trains, nature walks and unforgettable panoramic views.",

    highlights: [
      "Swiss scenic railway journeys",
      "Zermatt and the Matterhorn",
      "Interlaken exploration",
      "Jungfrau Region",
      "Lake Lucerne",
    ],

    image: journeyImages.switzerland.cover,
    heroImage: journeyImages.switzerland.hero,
    position: "center",

    gallery: [
      journeyImages.switzerland.cover,
      journeyImages.switzerland.adventure,
    ],

    itinerary: getItineraryBySlug("beyond-the-alps"),

    route: [
      {
        name: "Zurich",
        coordinates: [8.54, 47.37],
      },
      {
        name: "Lucerne",
        coordinates: [8.31, 47.05],
      },
      {
        name: "Interlaken",
        coordinates: [7.86, 46.69],
      },
      {
        name: "Zermatt",
        coordinates: [7.75, 46.02],
      },
    ],

    accommodation: getAccommodationBySlug("beyond-the-alps"),

    inclusions: defaultInclusions,
    exclusions: defaultExclusions,

    featured: true,
    signature: true,
    badge: "Alpine Collection",
  },

  // 04 — MALDIVES

  {
    id: 4,
    slug: "maldives-escape",

    title: "Escape to Paradise",

    subtitle:
      "A world away from everything.",

    destination: "Maldives",
    destinationSlug: "maldives",
    country: "Maldives",
    region: "Islands",

    category: "Luxury",
    duration: 7,
    nights: 6,
    difficulty: "Easy",
    groupSize: "Private Journey",
    bestTime: "November – April",

    description:
      "An intimate island retreat surrounded by turquoise lagoons, white-sand beaches and extraordinary marine life.",

    overview:
      "Escape to the quiet beauty of the Indian Ocean. Discover pristine beaches, vibrant coral reefs, ocean adventures and peaceful island retreats designed around relaxation and privacy.",

    highlights: [
      "Private island retreat",
      "Coral reef snorkelling",
      "Sunset ocean experiences",
      "Marine life exploration",
      "Luxury wellness treatments",
    ],

    image: journeyImages.maldives.cover,
    heroImage: journeyImages.maldives.hero,
    position: "center",

    gallery: [
      journeyImages.maldives.cover,
      journeyImages.maldives.resort,
    ],

    itinerary: getItineraryBySlug("maldives-escape"),

    route: [
      {
        name: "Malé",
        coordinates: [73.51, 4.17],
      },
      {
        name: "North Malé Atoll",
        coordinates: [73.5, 4.42],
      },
      {
        name: "Baa Atoll",
        coordinates: [72.95, 5.15],
      },
    ],

    accommodation: getAccommodationBySlug("maldives-escape"),

    inclusions: defaultInclusions,
    exclusions: defaultExclusions,

    featured: true,
    signature: true,
    badge: "Private Escape",
  },

  // 05 — NEPAL

  {
    id: 5,
    slug: "himalayan-expedition",

    title: "Into the Himalayas",

    subtitle:
      "Where mountains meet the soul.",

    destination: "Nepal",
    destinationSlug: "nepal",
    country: "Nepal",
    region: "Asia",

    category: "Adventure",
    duration: 12,
    nights: 11,
    difficulty: "Challenging",
    groupSize: "4–10 Travellers",
    bestTime: "March – May, October – November",

    description:
      "An adventurous journey through Himalayan trails, traditional mountain villages and breathtaking natural landscapes.",

    overview:
      "Experience the remarkable beauty of Nepal through mountain trekking, cultural encounters and peaceful Himalayan landscapes. Discover a journey shaped by nature, resilience and the warmth of local communities.",

    highlights: [
      "Kathmandu Valley",
      "Pokhara lakeside experiences",
      "Annapurna region trekking",
      "Traditional mountain villages",
      "Himalayan sunrise views",
    ],

    image: journeyImages.nepal.cover,
    heroImage: journeyImages.nepal.hero,
    position: "center",

    gallery: [
      journeyImages.nepal.cover,
      journeyImages.styles.adventure,
    ],

    itinerary: getItineraryBySlug("himalayan-expedition"),

    route: [
      {
        name: "Kathmandu",
        coordinates: [85.32, 27.71],
      },
      {
        name: "Pokhara",
        coordinates: [83.99, 28.21],
      },
      {
        name: "Ghandruk",
        coordinates: [83.81, 28.38],
      },
    ],

    accommodation: getAccommodationBySlug("himalayan-expedition"),

    inclusions: defaultInclusions,
    exclusions: defaultExclusions,

    featured: false,
    signature: true,
    badge: "Mountain Expedition",
  },

  // 06 — ITALY

  {
    id: 6,
    slug: "italian-escape",

    title: "The Italian Escape",

    subtitle:
      "The beauty of timeless living.",

    destination: "Italy",
    destinationSlug: "italy",
    country: "Italy",
    region: "Europe",

    category: "Culture",
    duration: 10,
    nights: 9,
    difficulty: "Easy",
    groupSize: "2–8 Travellers",
    bestTime: "April – June, September – October",

    description:
      "A cultural journey through historic cities, beautiful countryside and the timeless charm of Italy.",

    overview:
      "Explore Italy through its extraordinary architecture, regional cuisine, picturesque villages and centuries of cultural heritage. Slow down and experience the beauty of everyday Italian life.",

    highlights: [
      "Historic Rome",
      "Florence art and architecture",
      "Tuscan countryside",
      "Traditional culinary experiences",
      "Cinque Terre coastal villages",
    ],

    image: journeyImages.italy.cover,
    heroImage: journeyImages.italy.hero,
    position: "center",

    gallery: [
      journeyImages.italy.cover,
    ],

    itinerary: getItineraryBySlug("italian-escape"),

    route: [
      {
        name: "Rome",
        coordinates: [12.49, 41.9],
      },
      {
        name: "Florence",
        coordinates: [11.25, 43.77],
      },
      {
        name: "Siena",
        coordinates: [11.33, 43.32],
      },
      {
        name: "Cinque Terre",
        coordinates: [9.71, 44.12],
      },
    ],

    accommodation: getAccommodationBySlug("italian-escape"),

    inclusions: defaultInclusions,
    exclusions: defaultExclusions,

    featured: false,
    signature: true,
    badge: "Cultural Collection",
  },

  // 07 — KENYA

  {
    id: 7,
    slug: "call-of-the-wild",

    title: "Call of the Wild",

    subtitle:
      "Adventure in its purest form.",

    destination: "Kenya",
    destinationSlug: "kenya",
    country: "Kenya",
    region: "Africa",

    category: "Wildlife",
    duration: 9,
    nights: 8,
    difficulty: "Easy",
    groupSize: "2–8 Travellers",
    bestTime: "July – October",

    description:
      "Discover Kenya's remarkable wildlife, expansive grasslands and iconic safari landscapes.",

    overview:
      "Travel across some of Africa's most celebrated wildlife landscapes. Explore the Maasai Mara, discover remarkable birdlife and experience the dramatic scenery of Amboseli beneath Mount Kilimanjaro.",

    highlights: [
      "Maasai Mara safari",
      "Amboseli National Park",
      "Lake Nakuru exploration",
      "Wildlife photography",
      "Cultural encounters",
    ],

    image: journeyImages.kenya.cover,
    heroImage: journeyImages.kenya.hero,
    position: "center",

    gallery: [
      journeyImages.kenya.cover,
      journeyImages.styles.wildlife,
    ],

    itinerary: getItineraryBySlug("call-of-the-wild"),

    route: [
      {
        name: "Nairobi",
        coordinates: [36.82, -1.29],
      },
      {
        name: "Amboseli",
        coordinates: [37.26, -2.65],
      },
      {
        name: "Lake Nakuru",
        coordinates: [36.09, -0.36],
      },
      {
        name: "Maasai Mara",
        coordinates: [35.14, -1.49],
      },
    ],

    accommodation: getAccommodationBySlug("call-of-the-wild"),

    inclusions: defaultInclusions,
    exclusions: defaultExclusions,

    featured: false,
    signature: true,
    badge: "Wildlife Expedition",
  },

  // 08 — THAILAND

  {
    id: 8,
    slug: "hidden-kingdom",

    title: "The Hidden Kingdom",

    subtitle:
      "Discover a different rhythm.",

    destination: "Thailand",
    destinationSlug: "thailand",
    country: "Thailand",
    region: "Asia",

    category: "Exploration",
    duration: 10,
    nights: 9,
    difficulty: "Easy",
    groupSize: "2–8 Travellers",
    bestTime: "November – February",

    description:
      "Discover Thailand through sacred temples, vibrant local markets, tropical islands and unforgettable culinary experiences.",

    overview:
      "Explore Thailand's diverse landscapes and cultural traditions, from the historic temples of Chiang Mai to Bangkok's vibrant streets and the limestone coastlines of southern Thailand.",

    highlights: [
      "Bangkok cultural exploration",
      "Chiang Mai temples",
      "Traditional Thai cuisine",
      "Krabi island adventures",
      "Local market experiences",
    ],

    image: journeyImages.thailand.cover,
    heroImage: journeyImages.thailand.hero,
    position: "center",

    gallery: [
      journeyImages.thailand.cover,
    ],

    itinerary: getItineraryBySlug("hidden-kingdom"),

    route: [
      {
        name: "Bangkok",
        coordinates: [100.5, 13.75],
      },
      {
        name: "Chiang Mai",
        coordinates: [98.98, 18.79],
      },
      {
        name: "Krabi",
        coordinates: [98.91, 8.09],
      },
      {
        name: "Phuket",
        coordinates: [98.39, 7.88],
      },
    ],

    accommodation: getAccommodationBySlug("hidden-kingdom"),

    inclusions: defaultInclusions,
    exclusions: defaultExclusions,

    featured: false,
    signature: true,
    badge: "Discovery Collection",
  },

  // 09 — ICELAND

  {
    id: 9,
    slug: "fire-and-ice",

    title: "Land of Fire & Ice",

    subtitle:
      "At the edge of the extraordinary.",

    destination: "Iceland",
    destinationSlug: "iceland",
    country: "Iceland",
    region: "Europe",

    category: "Adventure",
    duration: 9,
    nights: 8,
    difficulty: "Moderate",
    groupSize: "2–8 Travellers",
    bestTime: "June – September",

    description:
      "An extraordinary road journey through Iceland's waterfalls, glaciers, volcanic landscapes and dramatic coastlines.",

    overview:
      "Discover a landscape shaped by powerful natural forces. Travel through Iceland's remarkable countryside, explore cascading waterfalls, black-sand beaches and glacial lagoons, and experience the raw beauty of the North Atlantic.",

    highlights: [
      "Golden Circle",
      "South Coast waterfalls",
      "Black-sand beaches",
      "Jökulsárlón Glacier Lagoon",
      "Volcanic landscapes",
    ],

    image: journeyImages.iceland.cover,
    heroImage: journeyImages.iceland.hero,
    position: "center",

    gallery: [
      journeyImages.iceland.cover,
    ],

    itinerary: getItineraryBySlug("fire-and-ice"),

    route: [
      {
        name: "Reykjavik",
        coordinates: [-21.94, 64.15],
      },
      {
        name: "Thingvellir",
        coordinates: [-21.12, 64.26],
      },
      {
        name: "Vik",
        coordinates: [-19.01, 63.42],
      },
      {
        name: "Jökulsárlón",
        coordinates: [-16.23, 64.08],
      },
    ],

    accommodation: getAccommodationBySlug("fire-and-ice"),

    inclusions: defaultInclusions,
    exclusions: defaultExclusions,

    featured: false,
    signature: true,
    badge: "Natural Wonders",
  },
];

// ========================================
// DATA HELPERS
// ========================================

export function getTourBySlug(slug: string) {
  return tours.find(
    (tour) => tour.slug === slug
  );
}

export function getFeaturedTours() {
  return tours.filter(
    (tour) => tour.featured
  );
}

export function getSignatureTours() {
  return tours.filter(
    (tour) => tour.signature
  );
}

export function getToursByCategory(
  category: JourneyCategory
) {
  return tours.filter(
    (tour) => tour.category === category
  );
}

export function getToursByDestination(
  destinationSlug: string
) {
  return tours.filter(
    (tour) =>
      tour.destinationSlug === destinationSlug
  );
}

