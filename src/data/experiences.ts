import type {
    Experience,
    ExperienceCategory,
    ExperienceCategoryInfo,
  } from "../types/experience";
  
  import {
    experienceImages,
  } from "../config/experience-images";
  
  // ========================================
  // EXPERIENCE CATEGORY FILTERS
  // ========================================
  
  export const experienceCategories = [
    "All Experiences",
    "Wildlife & Safari",
    "Trekking & Adventure",
    "Culture & Heritage",
    "Wellness & Rejuvenation",
    "Ocean & Islands",
    "Photography & Nature",
    "Culinary Experiences",
    "Luxury & Private Experiences",
  ] as const;
  
  export type ExperienceFilterCategory =
    (typeof experienceCategories)[number];
  
  // ========================================
  // CATEGORY INFORMATION
  // ========================================
  
  export const experienceCategoryInfo: ExperienceCategoryInfo[] = [
    {
      id: "wildlife",
      name: "Wildlife & Safari",
      shortName: "Wildlife & Safari",
      description:
        "Encounter extraordinary wildlife in some of the world's most remarkable natural landscapes.",
      image: experienceImages.wildlife.cover,
    },
    {
      id: "adventure",
      name: "Trekking & Adventure",
      shortName: "Adventure",
      description:
        "Explore dramatic mountains, remote trails and landscapes that reward the curious.",
      image: experienceImages.adventure.cover,
    },
    {
      id: "culture",
      name: "Culture & Heritage",
      shortName: "Culture",
      description:
        "Discover ancient traditions, remarkable architecture and meaningful cultural encounters.",
      image: experienceImages.culture.cover,
    },
    {
      id: "wellness",
      name: "Wellness & Rejuvenation",
      shortName: "Wellness",
      description:
        "Reconnect with yourself through restorative experiences in peaceful natural surroundings.",
      image: experienceImages.wellness.cover,
    },
    {
      id: "ocean",
      name: "Ocean & Islands",
      shortName: "Ocean & Islands",
      description:
        "Discover turquoise waters, tropical islands and extraordinary marine environments.",
      image: experienceImages.ocean.cover,
    },
    {
      id: "photography",
      name: "Photography & Nature",
      shortName: "Photography",
      description:
        "Capture remarkable landscapes and discover the natural world from a different perspective.",
      image: experienceImages.photography.cover,
    },
    {
      id: "culinary",
      name: "Culinary Experiences",
      shortName: "Culinary",
      description:
        "Discover destinations through their ingredients, flavours and culinary traditions.",
      image: experienceImages.culinary.cover,
    },
    {
      id: "luxury",
      name: "Luxury & Private Experiences",
      shortName: "Luxury",
      description:
        "Thoughtfully personalised experiences offering privacy, comfort and extraordinary settings.",
      image: experienceImages.luxury.cover,
    },
  ];
  
  // ========================================
  // DEFAULT INCLUSIONS AND EXCLUSIONS
  // ========================================
  
  const defaultInclusions = [
    "Experience planning assistance",
    "Selected guided activities as agreed",
    "Pre-experience travel information",
    "Personalised recommendations",
  ];
  
  const defaultExclusions = [
    "International and domestic flights",
    "Personal expenses",
    "Travel insurance",
    "Services not specified in the final itinerary",
  ];
  
  // ========================================
  // EXPERIENCE COLLECTION
  // ========================================
  
  export const experiences: Experience[] = [
  
    // ======================================
    // 01 — WILDLIFE & SAFARI
    // ======================================
  
    {
      id: 1,
      slug: "serengeti-wildlife-safari",
  
      title: "Serengeti Wildlife Safari",
      subtitle: "Where the wilderness comes alive.",
  
      category: "Wildlife & Safari",
  
      destination: "Tanzania",
      destinationSlug: "tanzania",
      country: "Tanzania",
      region: "Africa",
  
      description:
        "Explore the vast plains of the Serengeti and encounter Africa's remarkable wildlife in its natural habitat.",
  
      overview:
        "Journey through one of Africa's most celebrated wilderness landscapes, where open grasslands stretch towards distant horizons. Explore the Serengeti with knowledgeable local guides, discover its remarkable ecosystems and observe wildlife while respecting the rhythms of nature.",
  
      duration: "1–3 Days",
      difficulty: "Easy",
      groupSize: "2–8 Travellers",
      bestTime: "June – October",
  
      image: experienceImages.wildlife.cover,
      heroImage: experienceImages.wildlife.cover,
      position: "center",
  
      gallery: [
        experienceImages.wildlife.cover,
        experienceImages.wildlife.safari,
        experienceImages.wildlife.lion,
      ],
  
      highlights: [
        {
          title: "Guided Wildlife Drives",
          description:
            "Explore open grasslands and wildlife habitats with experienced local guides.",
        },
        {
          title: "Big Cat Encounters",
          description:
            "Look for lions and other predators in their natural surroundings.",
        },
        {
          title: "African Wilderness Landscapes",
          description:
            "Experience expansive savanna landscapes and remarkable sunrise views.",
        },
      ],
  
      inclusions: [
        ...defaultInclusions,
        "Selected safari drives",
        "Wildlife observation opportunities",
      ],
  
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "african-wilderness",
      ],
  
      featured: true,
      badge: "Signature Experience",
    },
  
    {
      id: 2,
      slug: "maasai-mara-safari",
  
      title: "Maasai Mara Safari",
      subtitle: "Adventure in its wildest form.",
  
      category: "Wildlife & Safari",
  
      destination: "Kenya",
      destinationSlug: "kenya",
      country: "Kenya",
      region: "Africa",
  
      description:
        "Discover Kenya's extraordinary savanna landscapes and remarkable wildlife diversity.",
  
      overview:
        "Explore the Maasai Mara's rolling grasslands, discover its wildlife and experience the distinctive character of Kenya's wilderness. Carefully planned game drives offer opportunities to observe animals and understand the delicate balance of the savanna ecosystem.",
  
      duration: "1–3 Days",
      difficulty: "Easy",
      groupSize: "2–8 Travellers",
      bestTime: "July – October",
  
      image: experienceImages.wildlife.safari,
      heroImage: experienceImages.wildlife.safari,
  
      gallery: [
        experienceImages.wildlife.safari,
        experienceImages.wildlife.lion,
        experienceImages.wildlife.nature,
      ],
  
      highlights: [
        {
          title: "Savanna Exploration",
          description:
            "Discover the expansive grasslands of the Maasai Mara.",
        },
        {
          title: "Wildlife Observation",
          description:
            "Look for elephants, giraffes, lions and other native wildlife.",
        },
        {
          title: "Cultural Discovery",
          description:
            "Explore opportunities for respectful, locally led cultural encounters.",
        },
      ],
  
      inclusions: [
        ...defaultInclusions,
        "Selected guided game drives",
      ],
  
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "call-of-the-wild",
      ],
  
      featured: false,
    },
  
    {
      id: 3,
      slug: "ngorongoro-crater-exploration",
  
      title: "Ngorongoro Crater Exploration",
      subtitle: "A remarkable world within a crater.",
  
      category: "Wildlife & Safari",
  
      destination: "Tanzania",
      destinationSlug: "tanzania",
      country: "Tanzania",
      region: "Africa",
  
      description:
        "Discover the extraordinary volcanic landscapes and diverse wildlife of Ngorongoro.",
  
      overview:
        "Descend into the remarkable Ngorongoro Crater, a vast volcanic caldera supporting a diverse ecosystem. Explore grasslands, wetlands and scenic viewpoints while learning about the region's geological and ecological history.",
  
      duration: "Full Day",
      difficulty: "Easy",
      groupSize: "2–6 Travellers",
      bestTime: "June – October",
  
      image: experienceImages.wildlife.nature,
      heroImage: experienceImages.wildlife.cover,
  
      gallery: [
        experienceImages.wildlife.nature,
        experienceImages.wildlife.cover,
      ],
  
      highlights: [
        {
          title: "Crater Landscapes",
          description:
            "Discover the scale and geological character of this remarkable caldera.",
        },
        {
          title: "Wildlife Habitats",
          description:
            "Explore diverse habitats with opportunities for wildlife observation.",
        },
        {
          title: "Scenic Viewpoints",
          description:
            "Enjoy panoramic views of the crater and surrounding highlands.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "african-wilderness",
      ],
  
      featured: false,
    },
  
    // ======================================
    // 02 — TREKKING & ADVENTURE
    // ======================================
  
    {
      id: 4,
      slug: "annapurna-himalayan-trek",
  
      title: "Annapurna Himalayan Trek",
      subtitle: "Above the ordinary.",
  
      category: "Trekking & Adventure",
  
      destination: "Nepal",
      destinationSlug: "nepal",
      country: "Nepal",
      region: "Asia",
  
      description:
        "Follow mountain trails through traditional villages and breathtaking Himalayan landscapes.",
  
      overview:
        "Discover the Annapurna region through carefully selected trekking routes, traditional mountain settlements and forested landscapes. Experience the Himalayas at a pace appropriate to your fitness, route and acclimatisation requirements.",
  
      duration: "4–7 Days",
      difficulty: "Challenging",
      groupSize: "4–10 Travellers",
      bestTime: "March – May, October – November",
  
      image: experienceImages.adventure.cover,
      heroImage: experienceImages.adventure.nepal,
  
      gallery: [
        experienceImages.adventure.nepal,
        experienceImages.adventure.cover,
        experienceImages.adventure.mountains,
      ],
  
      highlights: [
        {
          title: "Himalayan Trails",
          description:
            "Explore scenic mountain paths through the Annapurna region.",
        },
        {
          title: "Traditional Villages",
          description:
            "Discover local mountain communities and their distinctive architecture.",
        },
        {
          title: "Mountain Panoramas",
          description:
            "Enjoy remarkable views of Himalayan peaks when weather permits.",
        },
      ],
  
      inclusions: [
        ...defaultInclusions,
        "Trekking route planning",
        "Selected local guide services",
      ],
  
      exclusions: [
        ...defaultExclusions,
        "Personal trekking equipment",
        "Emergency evacuation expenses",
      ],
  
      relatedJourneySlugs: [
        "himalayan-expedition",
      ],
  
      featured: true,
      badge: "Mountain Expedition",
    },
  
    {
      id: 5,
      slug: "swiss-alpine-hiking",
  
      title: "Swiss Alpine Hiking",
      subtitle: "Discover life above the clouds.",
  
      category: "Trekking & Adventure",
  
      destination: "Switzerland",
      destinationSlug: "switzerland",
      country: "Switzerland",
      region: "Europe",
  
      description:
        "Discover alpine meadows, mountain trails and extraordinary Swiss panoramas.",
  
      overview:
        "Explore Switzerland's spectacular mountain landscapes through selected hiking trails around the Jungfrau region and Zermatt. Discover alpine villages, peaceful meadows and panoramic viewpoints on routes suited to your experience.",
  
      duration: "1–3 Days",
      difficulty: "Moderate",
      groupSize: "2–8 Travellers",
      bestTime: "June – September",
  
      image: experienceImages.adventure.mountains,
      heroImage: experienceImages.adventure.mountains,
  
      gallery: [
        experienceImages.adventure.mountains,
        experienceImages.adventure.cover,
      ],
  
      highlights: [
        {
          title: "Alpine Walking Trails",
          description:
            "Follow selected trails through spectacular mountain scenery.",
        },
        {
          title: "Mountain Villages",
          description:
            "Discover traditional Swiss settlements and alpine architecture.",
        },
        {
          title: "Panoramic Viewpoints",
          description:
            "Experience remarkable views of peaks, valleys and glaciers.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "beyond-the-alps",
      ],
  
      featured: false,
    },
  
    {
      id: 6,
      slug: "iceland-glacier-adventure",
  
      title: "Iceland Glacier Adventure",
      subtitle: "At the edge of the extraordinary.",
  
      category: "Trekking & Adventure",
  
      destination: "Iceland",
      destinationSlug: "iceland",
      country: "Iceland",
      region: "Europe",
  
      description:
        "Discover dramatic glacial landscapes and the extraordinary natural forces shaping Iceland.",
  
      overview:
        "Explore Iceland's remarkable glacier environments with appropriately qualified local guides. Discover ice formations, volcanic landscapes and the distinctive geography of a country shaped by fire and ice.",
  
      duration: "Half Day – Full Day",
      difficulty: "Moderate",
      groupSize: "4–8 Travellers",
      bestTime: "June – September",
  
      image: experienceImages.adventure.iceland,
      heroImage: experienceImages.adventure.iceland,
  
      gallery: [
        experienceImages.adventure.iceland,
        experienceImages.adventure.mountains,
      ],
  
      highlights: [
        {
          title: "Glacier Exploration",
          description:
            "Discover glacial terrain through suitable professionally guided activities.",
        },
        {
          title: "Ice Formations",
          description:
            "Observe remarkable natural ice structures where conditions permit.",
        },
        {
          title: "Volcanic Landscapes",
          description:
            "Learn how volcanic and glacial processes shape Iceland.",
        },
      ],
  
      inclusions: [
        ...defaultInclusions,
        "Specialist activity planning",
      ],
  
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "fire-and-ice",
      ],
  
      featured: false,
    },
  
    // ======================================
    // 03 — CULTURE & HERITAGE
    // ======================================
  
    {
      id: 7,
      slug: "historic-rome-discovery",
  
      title: "Historic Rome Discovery",
      subtitle: "Walk through centuries of history.",
  
      category: "Culture & Heritage",
  
      destination: "Italy",
      destinationSlug: "italy",
      country: "Italy",
      region: "Europe",
  
      description:
        "Explore Rome's ancient architecture, historic streets and remarkable cultural heritage.",
  
      overview:
        "Discover the layers of history that make Rome extraordinary. Explore ancient landmarks, elegant public squares and atmospheric neighbourhoods while uncovering the stories behind one of Europe's most historically significant cities.",
  
      duration: "Full Day",
      difficulty: "Easy",
      groupSize: "2–8 Travellers",
      bestTime: "April – June, September – October",
  
      image: experienceImages.culture.cover,
      heroImage: experienceImages.culture.cover,
  
      gallery: [
        experienceImages.culture.cover,
        experienceImages.culture.italy,
      ],
  
      highlights: [
        {
          title: "Ancient Roman Heritage",
          description:
            "Discover landmarks associated with Rome's ancient history.",
        },
        {
          title: "Historic Architecture",
          description:
            "Explore remarkable buildings, public squares and monuments.",
        },
        {
          title: "Local Neighbourhoods",
          description:
            "Experience the distinctive character of Rome beyond its famous landmarks.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "italian-escape",
      ],
  
      featured: true,
      badge: "Cultural Discovery",
    },
  
    {
      id: 8,
      slug: "balinese-temple-discovery",
  
      title: "Balinese Temple Discovery",
      subtitle: "Discover the island's spiritual heritage.",
  
      category: "Culture & Heritage",
  
      destination: "Bali",
      destinationSlug: "bali",
      country: "Indonesia",
      region: "Asia",
  
      description:
        "Discover sacred temples, traditional architecture and Bali's living cultural traditions.",
  
      overview:
        "Explore the spiritual and cultural heritage of Bali through selected temple visits and locally guided experiences. Learn about traditional architecture, religious customs and the importance of community in Balinese life.",
  
      duration: "Full Day",
      difficulty: "Easy",
      groupSize: "2–6 Travellers",
      bestTime: "April – October",
  
      image: experienceImages.culture.bali,
      heroImage: experienceImages.culture.bali,
  
      gallery: [
        experienceImages.culture.bali,
        experienceImages.wellness.nature,
      ],
  
      highlights: [
        {
          title: "Temple Architecture",
          description:
            "Explore traditional Balinese sacred architecture.",
        },
        {
          title: "Living Traditions",
          description:
            "Learn about local customs through respectful cultural encounters.",
        },
        {
          title: "Cultural Landscapes",
          description:
            "Discover the relationship between Bali's communities and natural environment.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "the-island-within",
      ],
  
      featured: false,
    },
  
    {
      id: 9,
      slug: "chiang-mai-heritage",
  
      title: "Chiang Mai Heritage",
      subtitle: "Discover northern Thailand's timeless charm.",
  
      category: "Culture & Heritage",
  
      destination: "Thailand",
      destinationSlug: "thailand",
      country: "Thailand",
      region: "Asia",
  
      description:
        "Explore historic temples, traditional craftsmanship and the cultural character of Chiang Mai.",
  
      overview:
        "Discover northern Thailand's rich cultural heritage through historic temple complexes, local neighbourhoods and traditional crafts. Experience Chiang Mai through its architecture, food and distinctive Lanna traditions.",
  
      duration: "1–2 Days",
      difficulty: "Easy",
      groupSize: "2–8 Travellers",
      bestTime: "November – February",
  
      image: experienceImages.culture.thailand,
      heroImage: experienceImages.culture.thailand,
  
      gallery: [
        experienceImages.culture.thailand,
        experienceImages.culinary.asian,
      ],
  
      highlights: [
        {
          title: "Historic Temples",
          description:
            "Discover Chiang Mai's remarkable religious architecture.",
        },
        {
          title: "Traditional Craftsmanship",
          description:
            "Explore locally made crafts and regional artistic traditions.",
        },
        {
          title: "Lanna Heritage",
          description:
            "Learn about northern Thailand's distinctive cultural identity.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "hidden-kingdom",
      ],
  
      featured: false,
    },
  
    // ======================================
    // 04 — WELLNESS & REJUVENATION
    // ======================================
  
    {
      id: 10,
      slug: "ubud-yoga-retreat",
  
      title: "Ubud Yoga Retreat",
      subtitle: "Find a slower rhythm.",
  
      category: "Wellness & Rejuvenation",
  
      destination: "Bali",
      destinationSlug: "bali",
      country: "Indonesia",
      region: "Asia",
  
      description:
        "Reconnect with yourself through yoga, mindfulness and peaceful tropical surroundings.",
  
      overview:
        "Discover a quieter side of Bali through a thoughtfully paced wellness experience in Ubud. Combine suitable yoga sessions, moments of reflection and restorative time surrounded by tropical greenery.",
  
      duration: "1–3 Days",
      difficulty: "Easy",
      groupSize: "2–6 Travellers",
      bestTime: "April – October",
  
      image: experienceImages.wellness.yoga,
      heroImage: experienceImages.wellness.cover,
  
      gallery: [
        experienceImages.wellness.yoga,
        experienceImages.wellness.nature,
        experienceImages.wellness.cover,
      ],
  
      highlights: [
        {
          title: "Yoga Sessions",
          description:
            "Participate in guided yoga appropriate to your experience level.",
        },
        {
          title: "Mindful Moments",
          description:
            "Enjoy opportunities for reflection and relaxation.",
        },
        {
          title: "Natural Surroundings",
          description:
            "Spend restorative time within Ubud's tropical landscapes.",
        },
      ],
  
      inclusions: [
        ...defaultInclusions,
        "Selected wellness sessions",
      ],
  
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "the-island-within",
      ],
  
      featured: true,
      badge: "Mindful Escape",
    },
  
    {
      id: 11,
      slug: "maldives-spa-escape",
  
      title: "Maldives Spa Escape",
      subtitle: "A moment entirely yours.",
  
      category: "Wellness & Rejuvenation",
  
      destination: "Maldives",
      destinationSlug: "maldives",
      country: "Maldives",
      region: "Islands",
  
      description:
        "Discover peaceful island surroundings and personalised relaxation experiences.",
  
      overview:
        "Slow down in the tranquillity of the Maldives. Enjoy a personalised wellness programme combining selected spa experiences, peaceful surroundings and unhurried time beside the ocean.",
  
      duration: "Half Day – Full Day",
      difficulty: "Easy",
      groupSize: "Private Experience",
      bestTime: "November – April",
  
      image: experienceImages.wellness.cover,
      heroImage: experienceImages.wellness.retreat,
  
      gallery: [
        experienceImages.wellness.cover,
        experienceImages.wellness.retreat,
        experienceImages.ocean.cover,
      ],
  
      highlights: [
        {
          title: "Personalised Spa Experiences",
          description:
            "Choose suitable treatments according to your preferences.",
        },
        {
          title: "Oceanfront Relaxation",
          description:
            "Enjoy peaceful surroundings and uninterrupted leisure time.",
        },
        {
          title: "Restorative Retreat",
          description:
            "Create a wellness experience around your preferred pace.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "maldives-escape",
      ],
  
      featured: false,
    },
  
    {
      id: 12,
      slug: "balinese-wellness-rituals",
  
      title: "Balinese Wellness Rituals",
      subtitle: "Rooted in tradition.",
  
      category: "Wellness & Rejuvenation",
  
      destination: "Bali",
      destinationSlug: "bali",
      country: "Indonesia",
      region: "Asia",
  
      description:
        "Discover traditional Balinese relaxation practices in serene natural settings.",
  
      overview:
        "Experience selected wellness traditions inspired by Bali's cultural heritage. Enjoy gentle relaxation practices, peaceful surroundings and locally guided experiences tailored to your interests.",
  
      duration: "Half Day – Full Day",
      difficulty: "Easy",
      groupSize: "2–6 Travellers",
      bestTime: "April – October",
  
      image: experienceImages.wellness.retreat,
      heroImage: experienceImages.wellness.cover,
  
      gallery: [
        experienceImages.wellness.retreat,
        experienceImages.wellness.nature,
      ],
  
      highlights: [
        {
          title: "Traditional Relaxation",
          description:
            "Discover selected Balinese wellness practices.",
        },
        {
          title: "Tropical Retreats",
          description:
            "Relax within peaceful natural surroundings.",
        },
        {
          title: "Personalised Sessions",
          description:
            "Select experiences appropriate to your individual preferences.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "the-island-within",
      ],
  
      featured: false,
    },
  
    // ======================================
    // 05 — OCEAN & ISLANDS
    // ======================================
  
    {
      id: 13,
      slug: "maldives-coral-reef-snorkelling",
  
      title: "Maldives Coral Reef Snorkelling",
      subtitle: "Discover the world beneath the surface.",
  
      category: "Ocean & Islands",
  
      destination: "Maldives",
      destinationSlug: "maldives",
      country: "Maldives",
      region: "Islands",
  
      description:
        "Explore vibrant coral reef environments and discover extraordinary tropical marine life.",
  
      overview:
        "Discover the underwater landscapes of the Maldives through appropriately guided snorkelling experiences. Explore selected reef environments while respecting marine wildlife and following local safety and conservation guidance.",
  
      duration: "2–4 Hours",
      difficulty: "Moderate",
      groupSize: "2–6 Travellers",
      bestTime: "November – April",
  
      image: experienceImages.ocean.underwater,
      heroImage: experienceImages.ocean.underwater,
  
      gallery: [
        experienceImages.ocean.underwater,
        experienceImages.ocean.cover,
        experienceImages.ocean.island,
      ],
  
      highlights: [
        {
          title: "Coral Reef Discovery",
          description:
            "Explore suitable reef environments with local guidance.",
        },
        {
          title: "Marine Wildlife",
          description:
            "Observe tropical fish and other marine species when present.",
        },
        {
          title: "Responsible Exploration",
          description:
            "Discover underwater environments without disturbing marine habitats.",
        },
      ],
  
      inclusions: [
        ...defaultInclusions,
        "Snorkelling activity coordination",
      ],
  
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "maldives-escape",
      ],
  
      featured: true,
      badge: "Ocean Discovery",
    },
  
    {
      id: 14,
      slug: "krabi-island-hopping",
  
      title: "Krabi Island Hopping",
      subtitle: "Follow the turquoise horizon.",
  
      category: "Ocean & Islands",
  
      destination: "Thailand",
      destinationSlug: "thailand",
      country: "Thailand",
      region: "Asia",
  
      description:
        "Explore limestone cliffs, tropical beaches and remarkable island landscapes.",
  
      overview:
        "Discover the extraordinary coastal landscapes surrounding Krabi through selected island excursions. Explore tropical beaches, dramatic limestone formations and clear waters, with routes adapted to weather and sea conditions.",
  
      duration: "Full Day",
      difficulty: "Easy",
      groupSize: "2–8 Travellers",
      bestTime: "November – April",
  
      image: experienceImages.ocean.thailand,
      heroImage: experienceImages.ocean.thailand,
  
      gallery: [
        experienceImages.ocean.thailand,
        experienceImages.ocean.island,
      ],
  
      highlights: [
        {
          title: "Tropical Island Discovery",
          description:
            "Explore selected islands and coastal landscapes.",
        },
        {
          title: "Limestone Formations",
          description:
            "Discover Krabi's distinctive geological scenery.",
        },
        {
          title: "Beach Experiences",
          description:
            "Enjoy leisure time at suitable coastal locations.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "hidden-kingdom",
      ],
  
      featured: false,
    },
  
    {
      id: 15,
      slug: "nusa-penida-discovery",
  
      title: "Nusa Penida Discovery",
      subtitle: "Beyond Bali's familiar shores.",
  
      category: "Ocean & Islands",
  
      destination: "Bali",
      destinationSlug: "bali",
      country: "Indonesia",
      region: "Asia",
  
      description:
        "Discover dramatic coastal cliffs, island landscapes and remarkable ocean viewpoints.",
  
      overview:
        "Explore the distinctive coastal scenery of Nusa Penida, where dramatic cliffs meet the Indian Ocean. Discover selected viewpoints and island landscapes through a thoughtfully paced excursion adapted to local conditions.",
  
      duration: "Full Day",
      difficulty: "Moderate",
      groupSize: "2–6 Travellers",
      bestTime: "April – October",
  
      image: experienceImages.ocean.island,
      heroImage: experienceImages.culture.bali,
  
      gallery: [
        experienceImages.ocean.island,
        experienceImages.culture.bali,
      ],
  
      highlights: [
        {
          title: "Coastal Viewpoints",
          description:
            "Discover dramatic cliffs and expansive ocean panoramas.",
        },
        {
          title: "Island Exploration",
          description:
            "Explore selected locations around Nusa Penida.",
        },
        {
          title: "Scenic Photography",
          description:
            "Capture the island's distinctive natural landscapes.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "the-island-within",
      ],
  
      featured: false,
    },
  
    // ======================================
    // 06 — PHOTOGRAPHY & NATURE
    // ======================================
  
    {
      id: 16,
      slug: "african-wildlife-photography",
  
      title: "African Wildlife Photography",
      subtitle: "Capture the untamed.",
  
      category: "Photography & Nature",
  
      destination: "Tanzania",
      destinationSlug: "tanzania",
      country: "Tanzania",
      region: "Africa",
  
      description:
        "Discover remarkable wildlife photography opportunities across Tanzania's wilderness.",
  
      overview:
        "Experience Tanzania's wilderness through the perspective of a photographer. Explore selected wildlife habitats, work with changing natural light and develop your understanding of animal behaviour while maintaining responsible observation distances.",
  
      duration: "1–3 Days",
      difficulty: "Easy",
      groupSize: "2–6 Travellers",
      bestTime: "June – October",
  
      image: experienceImages.photography.cover,
      heroImage: experienceImages.wildlife.safari,
  
      gallery: [
        experienceImages.photography.cover,
        experienceImages.wildlife.lion,
        experienceImages.wildlife.safari,
      ],
  
      highlights: [
        {
          title: "Wildlife Photography",
          description:
            "Capture wildlife encounters when opportunities arise.",
        },
        {
          title: "Golden Hour Landscapes",
          description:
            "Explore photographic opportunities in changing natural light.",
        },
        {
          title: "Responsible Observation",
          description:
            "Photograph wildlife while respecting animals and their habitats.",
        },
      ],
  
      inclusions: defaultInclusions,
  
      exclusions: [
        ...defaultExclusions,
        "Personal photography equipment",
      ],
  
      relatedJourneySlugs: [
        "african-wilderness",
      ],
  
      featured: false,
    },
  
    {
      id: 17,
      slug: "iceland-landscape-photography",
  
      title: "Iceland Landscape Photography",
      subtitle: "Nature without limits.",
  
      category: "Photography & Nature",
  
      destination: "Iceland",
      destinationSlug: "iceland",
      country: "Iceland",
      region: "Europe",
  
      description:
        "Capture Iceland's extraordinary waterfalls, volcanic terrain and dramatic coastal scenery.",
  
      overview:
        "Discover Iceland through its remarkable natural landscapes. Explore selected photographic locations featuring waterfalls, black-sand coastlines and glacial scenery, with flexible timing adapted to weather and natural light.",
  
      duration: "1–3 Days",
      difficulty: "Moderate",
      groupSize: "2–6 Travellers",
      bestTime: "June – September",
  
      image: experienceImages.photography.iceland,
      heroImage: experienceImages.photography.iceland,
  
      gallery: [
        experienceImages.photography.iceland,
        experienceImages.photography.landscape,
        experienceImages.photography.mountains,
      ],
  
      highlights: [
        {
          title: "Waterfall Photography",
          description:
            "Explore photographic opportunities around selected waterfalls.",
        },
        {
          title: "Volcanic Coastlines",
          description:
            "Discover Iceland's dramatic coastal landscapes from safe viewpoints.",
        },
        {
          title: "Changing Natural Light",
          description:
            "Adapt photographic exploration to weather and lighting conditions.",
        },
      ],
  
      inclusions: defaultInclusions,
  
      exclusions: [
        ...defaultExclusions,
        "Personal photography equipment",
      ],
  
      relatedJourneySlugs: [
        "fire-and-ice",
      ],
  
      featured: true,
      badge: "Natural Wonders",
    },
  
    {
      id: 18,
      slug: "amboseli-nature-discovery",
  
      title: "Amboseli Nature Discovery",
      subtitle: "In the shadow of Kilimanjaro.",
  
      category: "Photography & Nature",
  
      destination: "Kenya",
      destinationSlug: "kenya",
      country: "Kenya",
      region: "Africa",
  
      description:
        "Discover Amboseli's remarkable elephant habitats, wetlands and expansive landscapes.",
  
      overview:
        "Explore Amboseli's diverse natural environments, from open plains to seasonal wetlands. Discover opportunities for elephant observation and landscape photography, with views of Mount Kilimanjaro when visibility permits.",
  
      duration: "Full Day",
      difficulty: "Easy",
      groupSize: "2–8 Travellers",
      bestTime: "June – October",
  
      image: experienceImages.wildlife.safari,
      heroImage: experienceImages.wildlife.cover,
  
      gallery: [
        experienceImages.wildlife.safari,
        experienceImages.photography.cover,
      ],
  
      highlights: [
        {
          title: "Elephant Habitats",
          description:
            "Discover landscapes supporting Amboseli's elephant populations.",
        },
        {
          title: "Wetland Ecosystems",
          description:
            "Explore the region's diverse natural environments.",
        },
        {
          title: "Kilimanjaro Views",
          description:
            "Enjoy opportunities for mountain views in suitable weather.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "call-of-the-wild",
      ],
  
      featured: false,
    },
  
    // ======================================
    // 07 — CULINARY EXPERIENCES
    // ======================================
  
    {
      id: 19,
      slug: "tuscan-cooking-experience",
  
      title: "Tuscan Cooking Experience",
      subtitle: "Discover Italy through its flavours.",
  
      category: "Culinary Experiences",
  
      destination: "Italy",
      destinationSlug: "italy",
      country: "Italy",
      region: "Europe",
  
      description:
        "Discover traditional Italian ingredients and the art of preparing regional Tuscan dishes.",
  
      overview:
        "Experience Tuscany through its distinctive culinary traditions. Discover seasonal ingredients, learn selected cooking techniques and enjoy a thoughtfully arranged experience inspired by authentic regional cuisine.",
  
      duration: "3–5 Hours",
      difficulty: "Easy",
      groupSize: "2–8 Travellers",
      bestTime: "April – October",
  
      image: experienceImages.culinary.cover,
      heroImage: experienceImages.culinary.italian,
  
      gallery: [
        experienceImages.culinary.cover,
        experienceImages.culinary.italian,
        experienceImages.culinary.dining,
      ],
  
      highlights: [
        {
          title: "Traditional Pasta Preparation",
          description:
            "Discover selected techniques used in Italian cooking.",
        },
        {
          title: "Seasonal Ingredients",
          description:
            "Learn about ingredients associated with Tuscan cuisine.",
        },
        {
          title: "Shared Dining Experience",
          description:
            "Enjoy dishes prepared as part of the culinary experience.",
        },
      ],
  
      inclusions: [
        ...defaultInclusions,
        "Selected culinary activities",
      ],
  
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "italian-escape",
      ],
  
      featured: true,
      badge: "Taste of Italy",
    },
  
    {
      id: 20,
      slug: "thai-street-food-discovery",
  
      title: "Thai Street Food Discovery",
      subtitle: "A journey through extraordinary flavours.",
  
      category: "Culinary Experiences",
  
      destination: "Thailand",
      destinationSlug: "thailand",
      country: "Thailand",
      region: "Asia",
  
      description:
        "Discover vibrant food markets, regional ingredients and Thailand's distinctive street food culture.",
  
      overview:
        "Explore Thailand's culinary identity through selected food markets and locally guided tasting experiences. Discover regional ingredients, traditional cooking styles and the role food plays in everyday Thai life.",
  
      duration: "3–4 Hours",
      difficulty: "Easy",
      groupSize: "2–8 Travellers",
      bestTime: "Year-round",
  
      image: experienceImages.culinary.asian,
      heroImage: experienceImages.culinary.asian,
  
      gallery: [
        experienceImages.culinary.asian,
        experienceImages.culinary.dining,
        experienceImages.culture.thailand,
      ],
  
      highlights: [
        {
          title: "Local Food Markets",
          description:
            "Discover ingredients and culinary traditions in selected markets.",
        },
        {
          title: "Regional Flavours",
          description:
            "Sample suitable dishes reflecting local food culture.",
        },
        {
          title: "Culinary Storytelling",
          description:
            "Learn about the traditions behind selected Thai dishes.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "hidden-kingdom",
      ],
  
      featured: false,
    },
  
    {
      id: 21,
      slug: "balinese-culinary-discovery",
  
      title: "Balinese Culinary Discovery",
      subtitle: "The flavours of island life.",
  
      category: "Culinary Experiences",
  
      destination: "Bali",
      destinationSlug: "bali",
      country: "Indonesia",
      region: "Asia",
  
      description:
        "Explore traditional Balinese ingredients, aromatic spices and regional cooking practices.",
  
      overview:
        "Discover Bali through its culinary traditions. Explore selected local ingredients, learn about aromatic spice combinations and experience cooking practices that reflect the island's distinctive cultural identity.",
  
      duration: "3–5 Hours",
      difficulty: "Easy",
      groupSize: "2–6 Travellers",
      bestTime: "Year-round",
  
      image: experienceImages.culinary.asian,
      heroImage: experienceImages.culinary.dining,
  
      gallery: [
        experienceImages.culinary.asian,
        experienceImages.culinary.dining,
        experienceImages.culture.bali,
      ],
  
      highlights: [
        {
          title: "Traditional Ingredients",
          description:
            "Discover spices and ingredients associated with Balinese cooking.",
        },
        {
          title: "Local Cooking Techniques",
          description:
            "Explore selected traditional food preparation methods.",
        },
        {
          title: "Authentic Flavours",
          description:
            "Enjoy suitable dishes inspired by regional culinary traditions.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "the-island-within",
      ],
  
      featured: false,
    },
  
    // ======================================
    // 08 — LUXURY & PRIVATE EXPERIENCES
    // ======================================
  
    {
      id: 22,
      slug: "maldives-private-island-escape",
  
      title: "Private Island Escape",
      subtitle: "A world entirely your own.",
  
      category: "Luxury & Private Experiences",
  
      destination: "Maldives",
      destinationSlug: "maldives",
      country: "Maldives",
      region: "Islands",
  
      description:
        "Discover personalised island experiences surrounded by turquoise waters and tropical tranquillity.",
  
      overview:
        "Create a personalised island escape in the Maldives, combining peaceful surroundings, selected private experiences and unhurried leisure time. Each element can be tailored according to your preferences and confirmed availability.",
  
      duration: "1–3 Days",
      difficulty: "Easy",
      groupSize: "Private Experience",
      bestTime: "November – April",
  
      image: experienceImages.luxury.maldives,
      heroImage: experienceImages.luxury.maldives,
  
      gallery: [
        experienceImages.luxury.maldives,
        experienceImages.luxury.cover,
        experienceImages.wellness.cover,
      ],
  
      highlights: [
        {
          title: "Island Retreats",
          description:
            "Discover accommodation and experiences in peaceful island settings.",
        },
        {
          title: "Personalised Leisure",
          description:
            "Create a flexible schedule around your preferences.",
        },
        {
          title: "Private Experiences",
          description:
            "Explore suitable private activities subject to availability.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "maldives-escape",
      ],
  
      featured: true,
      badge: "Exclusive Escape",
    },
  
    {
      id: 23,
      slug: "swiss-scenic-rail-experience",
  
      title: "Swiss Scenic Rail Experience",
      subtitle: "The extraordinary art of slow travel.",
  
      category: "Luxury & Private Experiences",
  
      destination: "Switzerland",
      destinationSlug: "switzerland",
      country: "Switzerland",
      region: "Europe",
  
      description:
        "Discover Switzerland's spectacular alpine landscapes through thoughtfully selected scenic rail journeys.",
  
      overview:
        "Experience the beauty of Switzerland through its remarkable railway network. Travel through mountain valleys, alpine villages and scenic landscapes on carefully selected routes, with premium seating options where available.",
  
      duration: "1–2 Days",
      difficulty: "Easy",
      groupSize: "2–6 Travellers",
      bestTime: "June – September",
  
      image: experienceImages.luxury.alpine,
      heroImage: experienceImages.luxury.alpine,
  
      gallery: [
        experienceImages.luxury.alpine,
        experienceImages.adventure.mountains,
      ],
  
      highlights: [
        {
          title: "Scenic Railway Routes",
          description:
            "Discover Switzerland through selected panoramic rail journeys.",
        },
        {
          title: "Alpine Landscapes",
          description:
            "Experience mountain valleys and remarkable natural scenery.",
        },
        {
          title: "Comfortable Travel",
          description:
            "Explore premium travel options according to availability.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "beyond-the-alps",
      ],
  
      featured: false,
    },
  
    {
      id: 24,
      slug: "private-balinese-retreat",
  
      title: "Private Balinese Retreat",
      subtitle: "Somewhere extraordinary. Somewhere yours.",
  
      category: "Luxury & Private Experiences",
  
      destination: "Bali",
      destinationSlug: "bali",
      country: "Indonesia",
      region: "Asia",
  
      description:
        "Discover secluded tropical surroundings and personalised experiences inspired by Balinese hospitality.",
  
      overview:
        "Experience a more intimate side of Bali through a personalised retreat combining tropical landscapes, cultural discovery and unhurried relaxation. Select experiences and accommodation categories that reflect your individual way of travelling.",
  
      duration: "1–3 Days",
      difficulty: "Easy",
      groupSize: "Private Experience",
      bestTime: "April – October",
  
      image: experienceImages.luxury.retreat,
      heroImage: experienceImages.luxury.cover,
  
      gallery: [
        experienceImages.luxury.retreat,
        experienceImages.luxury.cover,
        experienceImages.wellness.nature,
      ],
  
      highlights: [
        {
          title: "Secluded Tropical Settings",
          description:
            "Discover peaceful surroundings inspired by Bali's natural beauty.",
        },
        {
          title: "Personalised Activities",
          description:
            "Choose experiences suited to your interests and preferred pace.",
        },
        {
          title: "Balinese Hospitality",
          description:
            "Discover the distinctive character of local hospitality traditions.",
        },
      ],
  
      inclusions: defaultInclusions,
      exclusions: defaultExclusions,
  
      relatedJourneySlugs: [
        "the-island-within",
      ],
  
      featured: false,
    },
  ];
  
  // ========================================
  // DESTINATION FILTER OPTIONS
  // ========================================
  
  export const experienceDestinations = [
    "All Destinations",
  
    ...Array.from(
      new Set(
        experiences.map(
          (experience) => experience.destination
        )
      )
    ).sort(),
  ];
  
  // ========================================
  // GET ALL EXPERIENCES
  // ========================================
  
  export function getAllExperiences(): Experience[] {
    return experiences;
  }
  
  // ========================================
  // GET EXPERIENCE BY SLUG
  // ========================================
  
  export function getExperienceBySlug(
    slug: string
  ): Experience | undefined {
    return experiences.find(
      (experience) => experience.slug === slug
    );
  }
  
  // ========================================
  // GET FEATURED EXPERIENCES
  // ========================================
  
  export function getFeaturedExperiences(): Experience[] {
    return experiences.filter(
      (experience) => experience.featured
    );
  }
  
  // ========================================
  // GET EXPERIENCES BY CATEGORY
  // ========================================
  
  export function getExperiencesByCategory(
    category: ExperienceCategory
  ): Experience[] {
    return experiences.filter(
      (experience) => experience.category === category
    );
  }
  
  // ========================================
  // GET EXPERIENCES BY DESTINATION
  // ========================================
  
  export function getExperiencesByDestination(
    destinationSlug: string
  ): Experience[] {
    return experiences.filter(
      (experience) =>
        experience.destinationSlug === destinationSlug
    );
  }
  
  // ========================================
  // GET EXPERIENCES BY JOURNEY
  // ========================================
  
  export function getExperiencesByJourney(
    journeySlug: string
  ): Experience[] {
    return experiences.filter(
      (experience) =>
        experience.relatedJourneySlugs.includes(
          journeySlug
        )
    );
  }
  
  // ========================================
  // GET RELATED EXPERIENCES
  // ========================================
  
  export function getRelatedExperiences(
    slug: string,
    limit = 3
  ): Experience[] {
    const currentExperience =
      getExperienceBySlug(slug);
  
    if (!currentExperience) {
      return [];
    }
  
    return experiences
      .filter(
        (experience) => experience.slug !== slug
      )
      .map((experience) => ({
        experience,
  
        score:
          (experience.category ===
          currentExperience.category
            ? 2
            : 0) +
  
          (experience.destinationSlug ===
          currentExperience.destinationSlug
            ? 3
            : 0),
      }))
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((item) => item.experience);
  }
  
  // ========================================
  // GET CATEGORY INFORMATION
  // ========================================
  
  export function getExperienceCategoryInfo(
    category: ExperienceCategory
  ): ExperienceCategoryInfo | undefined {
    return experienceCategoryInfo.find(
      (item) => item.name === category
    );
  }
  
  // ========================================
  // GET CATEGORY EXPERIENCE COUNT
  // ========================================
  
  export function getExperienceCategoryCount(
    category: ExperienceCategory
  ): number {
    return getExperiencesByCategory(
      category
    ).length;
  }