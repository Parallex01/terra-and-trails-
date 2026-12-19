import type { ItineraryDay } from "../types/tour";

import { journeyImages } from "../config/journey-images";

// ========================================
// ITINERARY DATA HELPER
// ========================================

function day(
  number: number,
  title: string,
  location: string,
  description: string,
  activities: string[],
  accommodation?: string,
  image?: string
): ItineraryDay {
  return {
    day: number,
    title,
    location,
    description,
    activities,
    accommodation,
    image,
  };
}

// ========================================
// 01 — TANZANIA
// ========================================

const tanzania: ItineraryDay[] = [
  day(
    1,
    "Welcome to Tanzania",
    "Arusha",
    "Arrive in Tanzania, meet your local guide and settle into your accommodation. Spend the remainder of the day relaxing before your wilderness expedition begins.",
    [
      "Airport arrival and transfer",
      "Welcome briefing",
      "Leisure time",
    ],
    "Arusha Lodge",
    journeyImages.tanzania.hero
  ),

  day(
    2,
    "Into the Wilderness",
    "Tarangire National Park",
    "Travel towards Tarangire National Park, known for its ancient baobab trees, elephant populations and expansive natural landscapes.",
    [
      "Scenic countryside drive",
      "Guided wildlife safari",
      "Wildlife photography",
    ],
    "Safari Lodge",
    journeyImages.tanzania.wildlife
  ),

  day(
    3,
    "The Ngorongoro Highlands",
    "Karatu",
    "Discover the fertile highlands surrounding Ngorongoro, with opportunities to experience local traditions and enjoy the peaceful countryside.",
    [
      "Highland exploration",
      "Local cultural experience",
      "Relaxation at the lodge",
    ],
    "Highland Lodge",
    journeyImages.tanzania.wilderness
  ),

  day(
    4,
    "A World Within a Crater",
    "Ngorongoro Crater",
    "Explore the remarkable volcanic landscape of Ngorongoro on a guided safari, observing wildlife within one of Tanzania's most distinctive natural environments.",
    [
      "Crater wildlife drive",
      "Scenic viewpoints",
      "Nature observation",
    ],
    "Highland Lodge",
    journeyImages.tanzania.cover
  ),

  day(
    5,
    "The Endless Plains",
    "Serengeti National Park",
    "Continue towards the Serengeti, where seemingly endless grasslands create an extraordinary setting for wildlife encounters.",
    [
      "Transfer to Serengeti",
      "Afternoon game drive",
      "Sunset in the wilderness",
    ],
    "Serengeti Safari Camp",
    journeyImages.tanzania.hero
  ),

  day(
    6,
    "Life in the Wild",
    "Serengeti National Park",
    "Spend the day exploring the Serengeti with your guide, discovering its diverse habitats and observing wildlife in its natural surroundings.",
    [
      "Morning wildlife drive",
      "Guided nature exploration",
      "Afternoon safari",
    ],
    "Serengeti Safari Camp",
    journeyImages.tanzania.wildlife
  ),

  day(
    7,
    "Beyond the Horizon",
    "Serengeti National Park",
    "Enjoy another day in the wilderness, exploring different areas of the park according to seasonal conditions and wildlife movements.",
    [
      "Wildlife tracking with a guide",
      "Landscape photography",
      "Evening camp experience",
    ],
    "Serengeti Safari Camp",
    journeyImages.tanzania.wilderness
  ),

  day(
    8,
    "A Slower Rhythm",
    "Serengeti National Park",
    "Take time to appreciate the wilderness at a slower pace, with flexible safari activities and opportunities to relax at camp.",
    [
      "Optional game drive",
      "Camp relaxation",
      "Sunset observation",
    ],
    "Serengeti Safari Camp",
    journeyImages.tanzania.cover
  ),

  day(
    9,
    "Return Through the Highlands",
    "Arusha",
    "Return towards Arusha, reflecting on the landscapes and wildlife encounters that have shaped your expedition.",
    [
      "Return transfer",
      "Scenic countryside",
      "Farewell evening",
    ],
    "Arusha Lodge"
  ),

  day(
    10,
    "Until the Next Adventure",
    "Arusha",
    "Enjoy a relaxed final morning before transferring to the airport for your onward journey.",
    [
      "Breakfast",
      "Airport transfer",
      "Departure",
    ]
  ),
];

// ========================================
// 02 — BALI
// ========================================

const bali: ItineraryDay[] = [
  day(
    1,
    "An Island Welcome",
    "Denpasar / Ubud",
    "Arrive in Bali and travel towards Ubud, surrounded by tropical landscapes and traditional villages.",
    ["Airport transfer", "Resort check-in", "Leisure time"],
    "Ubud Retreat",
    journeyImages.bali.hero
  ),

  day(
    2,
    "The Cultural Heart of Bali",
    "Ubud",
    "Discover Ubud's artistic heritage, traditional architecture and vibrant local markets.",
    ["Cultural walk", "Local markets", "Artisan experiences"],
    "Ubud Retreat"
  ),

  day(
    3,
    "Among the Rice Terraces",
    "Tegallalang",
    "Explore Bali's distinctive rice terraces and enjoy the tranquillity of its rural landscapes.",
    ["Rice terrace walk", "Village exploration", "Photography"],
    "Ubud Retreat",
    journeyImages.bali.cover
  ),

  day(
    4,
    "Reconnect and Restore",
    "Ubud",
    "Dedicate the day to personal wellbeing through optional yoga, traditional wellness experiences and peaceful surroundings.",
    ["Yoga session", "Wellness experience", "Personal leisure"],
    "Ubud Retreat",
    journeyImages.bali.nature
  ),

  day(
    5,
    "Sacred Landscapes",
    "Uluwatu",
    "Travel towards Bali's southern coastline and discover its dramatic cliffs and cultural landmarks.",
    ["Coastal exploration", "Temple visit", "Sunset views"],
    "Coastal Resort"
  ),

  day(
    6,
    "Beyond the Mainland",
    "Nusa Penida",
    "Discover the rugged coastal scenery and distinctive island landscapes of Nusa Penida, subject to sea conditions.",
    ["Island excursion", "Coastal viewpoints", "Photography"],
    "Coastal Resort"
  ),

  day(
    7,
    "Time for Yourself",
    "Southern Bali",
    "Enjoy a flexible day of relaxation, beach exploration or optional wellness experiences.",
    ["Beach leisure", "Optional spa", "Sunset dinner"],
    "Coastal Resort"
  ),

  day(
    8,
    "Farewell to the Island",
    "Denpasar",
    "Conclude your island journey with a transfer to the airport.",
    ["Breakfast", "Airport transfer", "Departure"]
  ),
];

// ========================================
// 03 — SWITZERLAND
// ========================================

const switzerland: ItineraryDay[] = [
  day(
    1,
    "Welcome to the Alps",
    "Zurich",
    "Arrive in Switzerland and discover the elegant atmosphere of Zurich.",
    ["Arrival", "Old town exploration", "Leisure"],
    "Zurich Boutique Hotel",
    journeyImages.switzerland.hero
  ),

  day(
    2,
    "Lakeside Living",
    "Lucerne",
    "Travel to Lucerne and discover its historic streets, lakeside scenery and mountain surroundings.",
    ["Scenic train journey", "Old town walk", "Lake views"],
    "Lucerne Hotel"
  ),

  day(
    3,
    "Above the Clouds",
    "Lucerne Region",
    "Experience the surrounding alpine landscapes through a mountain excursion, depending on weather conditions.",
    ["Mountain excursion", "Panoramic viewpoints", "Nature walks"],
    "Lucerne Hotel",
    journeyImages.switzerland.cover
  ),

  day(
    4,
    "Between Two Lakes",
    "Interlaken",
    "Continue towards Interlaken through beautiful Swiss countryside.",
    ["Scenic railway", "Lakeside exploration", "Village walks"],
    "Interlaken Hotel"
  ),

  day(
    5,
    "The Jungfrau Region",
    "Grindelwald / Lauterbrunnen",
    "Discover dramatic alpine valleys, waterfalls and mountain villages.",
    ["Alpine village visits", "Nature walks", "Photography"],
    "Interlaken Hotel",
    journeyImages.switzerland.adventure
  ),

  day(
    6,
    "Towards the Matterhorn",
    "Zermatt",
    "Travel to the mountain village of Zermatt and enjoy its distinctive alpine atmosphere.",
    ["Rail journey", "Village exploration", "Mountain views"],
    "Zermatt Alpine Hotel"
  ),

  day(
    7,
    "A Journey Above the Ordinary",
    "Zermatt",
    "Explore the surrounding mountains through suitable seasonal excursions and scenic viewpoints.",
    ["Mountain railway", "Panoramic views", "Leisure"],
    "Zermatt Alpine Hotel",
    journeyImages.switzerland.hero
  ),

  day(
    8,
    "Farewell Switzerland",
    "Zurich",
    "Return towards Zurich for your onward journey, allowing sufficient time for the airport transfer.",
    ["Return railway journey", "Airport transfer", "Departure"]
  ),
];

// ========================================
// 04 — MALDIVES
// ========================================

const maldives: ItineraryDay[] = [
  day(
    1,
    "Arrival in Paradise",
    "Malé / North Malé Atoll",
    "Arrive in the Maldives and transfer to your island accommodation.",
    ["Airport arrival", "Island transfer", "Resort check-in"],
    "Island Resort",
    journeyImages.maldives.hero
  ),

  day(
    2,
    "A World Away",
    "North Malé Atoll",
    "Enjoy a peaceful introduction to island life surrounded by turquoise waters.",
    ["Beach relaxation", "Lagoon swimming", "Sunset views"],
    "Island Resort"
  ),

  day(
    3,
    "Beneath the Surface",
    "North Malé Atoll",
    "Discover the underwater environment through suitable guided snorkelling experiences.",
    ["Guided snorkelling", "Marine life observation", "Ocean leisure"],
    "Island Resort",
    journeyImages.maldives.cover
  ),

  day(
    4,
    "Across the Indian Ocean",
    "Baa Atoll",
    "Transfer to Baa Atoll according to the confirmed island arrangements and transport schedule.",
    ["Island transfer", "Resort check-in", "Leisure"],
    "Baa Atoll Retreat"
  ),

  day(
    5,
    "Ocean Encounters",
    "Baa Atoll",
    "Explore the surrounding marine environment through responsible guided activities, subject to seasonal conditions.",
    ["Marine exploration", "Snorkelling", "Beach leisure"],
    "Baa Atoll Retreat"
  ),

  day(
    6,
    "The Art of Doing Nothing",
    "Baa Atoll",
    "Enjoy a final full day dedicated to relaxation and personal wellbeing.",
    ["Optional spa", "Private leisure", "Sunset experience"],
    "Baa Atoll Retreat",
    journeyImages.maldives.resort
  ),

  day(
    7,
    "Until We Meet Again",
    "Malé",
    "Transfer back to the airport for your onward flight.",
    ["Breakfast", "Airport transfer", "Departure"]
  ),
];

// ========================================
// 05 — NEPAL
// ========================================

const nepal: ItineraryDay[] = [
  day(
    1,
    "Welcome to Nepal",
    "Kathmandu",
    "Arrive in Kathmandu and meet your expedition team.",
    ["Airport transfer", "Hotel check-in", "Welcome briefing"],
    "Kathmandu Hotel",
    journeyImages.nepal.hero
  ),

  day(
    2,
    "A City of Heritage",
    "Kathmandu Valley",
    "Explore the cultural and architectural heritage of Kathmandu Valley.",
    ["Heritage sites", "Cultural exploration", "Local cuisine"],
    "Kathmandu Hotel"
  ),

  day(
    3,
    "Towards the Mountains",
    "Pokhara",
    "Travel to Pokhara and enjoy its peaceful lakeside atmosphere.",
    ["Transfer to Pokhara", "Lakeside walk", "Mountain views"],
    "Pokhara Hotel"
  ),

  day(
    4,
    "Preparing for the Trail",
    "Pokhara",
    "Meet your trekking guide, review equipment and prepare for the mountain journey.",
    ["Equipment check", "Safety briefing", "Preparation"],
    "Pokhara Hotel"
  ),

  day(
    5,
    "The First Steps",
    "Annapurna Foothills",
    "Begin a guided trek through the foothills, following trails suited to the group's fitness and conditions.",
    ["Guided trekking", "Village trails", "Nature exploration"],
    "Mountain Teahouse",
    journeyImages.styles.adventure
  ),

  day(
    6,
    "Among the Mountain Villages",
    "Ghandruk",
    "Discover traditional mountain settlements and enjoy views of the surrounding Himalayan landscape.",
    ["Village exploration", "Guided walking", "Cultural encounters"],
    "Mountain Teahouse"
  ),

  day(
    7,
    "A Himalayan Morning",
    "Annapurna Region",
    "Continue through the mountain landscape with a flexible route selected by your guide.",
    ["Mountain trekking", "Scenic viewpoints", "Photography"],
    "Mountain Teahouse",
    journeyImages.nepal.cover
  ),

  day(
    8,
    "The Quiet of the Mountains",
    "Annapurna Region",
    "Enjoy a flexible day for rest, short walks and exploration appropriate to local conditions.",
    ["Rest and recovery", "Optional short walks", "Mountain views"],
    "Mountain Teahouse"
  ),

  day(
    9,
    "Back Through the Foothills",
    "Annapurna Foothills",
    "Begin the return journey through forested trails and rural settlements.",
    ["Guided descent", "Village trails", "Nature observation"],
    "Mountain Teahouse"
  ),

  day(
    10,
    "Return to the Lakeside",
    "Pokhara",
    "Complete the trekking experience and return to Pokhara for a relaxing evening.",
    ["Final trekking section", "Transfer", "Rest"],
    "Pokhara Hotel"
  ),

  day(
    11,
    "The Final Chapter",
    "Kathmandu",
    "Return to Kathmandu and enjoy a final evening in Nepal.",
    ["Return transfer", "Leisure", "Farewell dinner"],
    "Kathmandu Hotel"
  ),

  day(
    12,
    "Farewell Himalayas",
    "Kathmandu",
    "Transfer to the airport for your onward journey.",
    ["Breakfast", "Airport transfer", "Departure"]
  ),
];

// ========================================
// 06 — ITALY
// ========================================

const italy: ItineraryDay[] = [
  day(
    1,
    "Benvenuti in Italia",
    "Rome",
    "Arrive in Rome and discover the atmosphere of the Eternal City.",
    ["Airport transfer", "Hotel check-in", "Evening walk"],
    "Rome Boutique Hotel",
    journeyImages.italy.hero
  ),

  day(
    2,
    "The Eternal City",
    "Rome",
    "Discover Rome's historic landmarks and remarkable architectural heritage.",
    ["Historic city tour", "Architecture", "Local cuisine"],
    "Rome Boutique Hotel"
  ),

  day(
    3,
    "Rome at Your Own Pace",
    "Rome",
    "Explore neighbourhoods, galleries and traditional Italian cafés.",
    ["Independent exploration", "Art and culture", "Leisure"],
    "Rome Boutique Hotel"
  ),

  day(
    4,
    "Into the Renaissance",
    "Florence",
    "Travel to Florence and discover its artistic and architectural traditions.",
    ["Train journey", "Historic centre", "Art exploration"],
    "Florence Boutique Hotel"
  ),

  day(
    5,
    "Art and Everyday Life",
    "Florence",
    "Spend the day exploring Florence's cultural heritage and artisan traditions.",
    ["Museum visits", "Artisan workshops", "Local markets"],
    "Florence Boutique Hotel"
  ),

  day(
    6,
    "The Tuscan Countryside",
    "Tuscany",
    "Discover rolling hills, traditional villages and the slower rhythm of rural Italy.",
    ["Countryside drive", "Village exploration", "Regional cuisine"],
    "Tuscan Country Retreat"
  ),

  day(
    7,
    "Timeless Siena",
    "Siena",
    "Explore Siena's medieval streets and distinctive architectural character.",
    ["Historic walking tour", "Local food", "Countryside leisure"],
    "Tuscan Country Retreat"
  ),

  day(
    8,
    "Where Land Meets Sea",
    "Cinque Terre",
    "Travel towards the colourful coastal villages of Cinque Terre.",
    ["Coastal transfer", "Village exploration", "Sea views"],
    "Coastal Guesthouse",
    journeyImages.italy.cover
  ),

  day(
    9,
    "The Italian Riviera",
    "Cinque Terre",
    "Enjoy coastal scenery, local cuisine and village exploration at a relaxed pace.",
    ["Coastal walks", "Village visits", "Regional cuisine"],
    "Coastal Guesthouse"
  ),

  day(
    10,
    "Arrivederci",
    "Liguria",
    "Transfer to the agreed departure airport or railway station.",
    ["Breakfast", "Departure transfer", "Onward journey"]
  ),
];

// ========================================
// 07 — KENYA
// ========================================

const kenya: ItineraryDay[] = [
  day(
    1,
    "Welcome to East Africa",
    "Nairobi",
    "Arrive in Nairobi and prepare for your Kenyan wildlife expedition.",
    ["Airport transfer", "Welcome briefing", "Rest"],
    "Nairobi Hotel",
    journeyImages.kenya.hero
  ),

  day(
    2,
    "Beneath Kilimanjaro",
    "Amboseli",
    "Travel to Amboseli and discover its distinctive landscapes.",
    ["Scenic transfer", "Wildlife drive", "Mountain views"],
    "Amboseli Safari Lodge"
  ),

  day(
    3,
    "Among the Elephants",
    "Amboseli",
    "Explore the park with a guide and observe its remarkable wildlife.",
    ["Morning safari", "Wildlife photography", "Afternoon safari"],
    "Amboseli Safari Lodge",
    journeyImages.kenya.cover
  ),

  day(
    4,
    "The Great Rift Valley",
    "Lake Nakuru",
    "Travel through Kenya's countryside towards Lake Nakuru.",
    ["Scenic drive", "Rift Valley landscapes", "Lodge check-in"],
    "Lake Nakuru Lodge"
  ),

  day(
    5,
    "Life Around the Lake",
    "Lake Nakuru",
    "Discover the wildlife and birdlife of the surrounding national park.",
    ["Guided safari", "Birdwatching", "Nature observation"],
    "Lake Nakuru Lodge"
  ),

  day(
    6,
    "Into the Maasai Mara",
    "Maasai Mara",
    "Continue towards the vast grasslands of the Maasai Mara.",
    ["Safari transfer", "Afternoon game drive", "Camp experience"],
    "Maasai Mara Safari Camp",
    journeyImages.styles.wildlife
  ),

  day(
    7,
    "The Call of the Wild",
    "Maasai Mara",
    "Spend the day exploring the reserve with your local guide.",
    ["Morning safari", "Wildlife observation", "Evening safari"],
    "Maasai Mara Safari Camp"
  ),

  day(
    8,
    "Beyond the Savanna",
    "Maasai Mara",
    "Enjoy a flexible final safari day with optional cultural experiences.",
    ["Guided safari", "Optional cultural visit", "Sunset views"],
    "Maasai Mara Safari Camp"
  ),

  day(
    9,
    "Farewell Kenya",
    "Nairobi",
    "Return to Nairobi for your onward journey.",
    ["Return transfer", "Airport transfer", "Departure"]
  ),
];

// ========================================
// 08 — THAILAND
// ========================================

const thailand: ItineraryDay[] = [
  day(
    1,
    "Welcome to the Kingdom",
    "Bangkok",
    "Arrive in Bangkok and experience the city's vibrant atmosphere.",
    ["Airport transfer", "Hotel check-in", "Leisure"],
    "Bangkok Boutique Hotel",
    journeyImages.thailand.hero
  ),

  day(
    2,
    "The Spirit of Bangkok",
    "Bangkok",
    "Discover historic temples, traditional architecture and riverside neighbourhoods.",
    ["Temple visits", "Cultural exploration", "Local markets"],
    "Bangkok Boutique Hotel"
  ),

  day(
    3,
    "Flavours of Thailand",
    "Bangkok",
    "Explore Thailand's culinary traditions through markets and local food experiences.",
    ["Food exploration", "Market visits", "Optional cooking class"],
    "Bangkok Boutique Hotel"
  ),

  day(
    4,
    "Towards the Northern Hills",
    "Chiang Mai",
    "Travel north to Chiang Mai and discover its distinctive cultural atmosphere.",
    ["Domestic transfer", "Old city exploration", "Leisure"],
    "Chiang Mai Retreat"
  ),

  day(
    5,
    "Sacred Traditions",
    "Chiang Mai",
    "Explore northern Thailand's temples and local traditions.",
    ["Temple exploration", "Artisan experiences", "Local cuisine"],
    "Chiang Mai Retreat"
  ),

  day(
    6,
    "The Northern Countryside",
    "Chiang Mai",
    "Discover the surrounding countryside through guided experiences.",
    ["Nature exploration", "Village visits", "Photography"],
    "Chiang Mai Retreat"
  ),

  day(
    7,
    "Towards the Andaman Sea",
    "Krabi",
    "Travel south towards Krabi's dramatic limestone landscapes.",
    ["Domestic transfer", "Resort check-in", "Beach leisure"],
    "Krabi Resort"
  ),

  day(
    8,
    "Island Discoveries",
    "Krabi",
    "Explore the surrounding islands, subject to weather and sea conditions.",
    ["Island excursion", "Ocean exploration", "Beach relaxation"],
    "Krabi Resort",
    journeyImages.thailand.cover
  ),

  day(
    9,
    "A Coastal Escape",
    "Phuket",
    "Continue towards Phuket for a relaxed final evening.",
    ["Coastal transfer", "Local exploration", "Sunset leisure"],
    "Phuket Resort"
  ),

  day(
    10,
    "Farewell Thailand",
    "Phuket",
    "Transfer to the airport for your onward flight.",
    ["Breakfast", "Airport transfer", "Departure"]
  ),
];

// ========================================
// 09 — ICELAND
// ========================================

const iceland: ItineraryDay[] = [
  day(
    1,
    "Welcome to Fire and Ice",
    "Reykjavik",
    "Arrive in Iceland and discover the atmosphere of its capital.",
    ["Airport transfer", "City exploration", "Rest"],
    "Reykjavik Hotel",
    journeyImages.iceland.hero
  ),

  day(
    2,
    "The Golden Circle",
    "Thingvellir",
    "Discover remarkable geological landscapes and natural landmarks along the Golden Circle.",
    ["National park visit", "Geothermal landscapes", "Waterfalls"],
    "Golden Circle Guesthouse"
  ),

  day(
    3,
    "The Southern Waterfalls",
    "South Coast",
    "Travel along Iceland's southern coastline and explore its dramatic waterfalls.",
    ["Scenic road journey", "Waterfall visits", "Photography"],
    "South Coast Hotel"
  ),

  day(
    4,
    "Where the Ocean Meets the Land",
    "Vik",
    "Discover volcanic coastal landscapes and black-sand beaches from designated safe areas.",
    ["Coastal exploration", "Volcanic landscapes", "Village visit"],
    "Vik Guesthouse",
    journeyImages.iceland.cover
  ),

  day(
    5,
    "Into the Glacial Landscape",
    "Southeast Iceland",
    "Travel through landscapes shaped by glaciers and volcanic activity.",
    ["Scenic drive", "Glacier viewpoints", "Nature exploration"],
    "Glacier Region Hotel"
  ),

  day(
    6,
    "The Ice Lagoon",
    "Jökulsárlón",
    "Explore the glacial lagoon and surrounding coastal landscapes.",
    ["Glacier lagoon visit", "Coastal photography", "Optional guided excursion"],
    "Glacier Region Hotel"
  ),

  day(
    7,
    "Return Along the Coast",
    "South Coast",
    "Journey westward with opportunities to revisit scenic locations.",
    ["Scenic return drive", "Nature stops", "Leisure"],
    "South Coast Hotel"
  ),

  day(
    8,
    "A Moment of Stillness",
    "Reykjavik",
    "Return to Reykjavik and enjoy a flexible final day.",
    ["City exploration", "Optional geothermal bathing", "Farewell evening"],
    "Reykjavik Hotel"
  ),

  day(
    9,
    "Until the Next Horizon",
    "Keflavik",
    "Transfer to the airport for your onward journey.",
    ["Breakfast", "Airport transfer", "Departure"]
  ),
];

// ========================================
// ITINERARY REGISTRY
// ========================================

export const itineraries: Record<
  string,
  ItineraryDay[]
> = {
  "african-wilderness": tanzania,
  "the-island-within": bali,
  "beyond-the-alps": switzerland,
  "maldives-escape": maldives,
  "himalayan-expedition": nepal,
  "italian-escape": italy,
  "call-of-the-wild": kenya,
  "hidden-kingdom": thailand,
  "fire-and-ice": iceland,
};

// ========================================
// GET ITINERARY BY TOUR SLUG
// ========================================

export function getItineraryBySlug(
  slug: string
): ItineraryDay[] {
  return itineraries[slug] ?? [];
}