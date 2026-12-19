import type {
    JourneyAccommodation,
  } from "../types/tour";
  
  import {
    accommodationImages,
  } from "../config/accommodation-images";
  
  // ========================================
  // ACCOMMODATION DATA HELPER
  // ========================================
  
  function stay(
    name: string,
    location: string,
    type: string,
    description: string,
    image: string
  ): JourneyAccommodation {
    return {
      name,
      location,
      type,
      description,
      image,
    };
  }
  
  // ========================================
  // 01 — TANZANIA
  // ========================================
  
  const tanzania: JourneyAccommodation[] = [
  
    stay(
      "Highland Retreats",
      "Arusha, Tanzania",
      "Boutique Retreat",
      "Begin your African expedition in a peaceful retreat surrounded by lush gardens and the landscapes of northern Tanzania. A comfortable setting to unwind and prepare for the adventures ahead.",
      accommodationImages.tanzania.retreat
    ),
  
    stay(
      "Serengeti Wilderness Camps",
      "Serengeti, Tanzania",
      "Tented Wilderness Camp",
      "Experience the rhythm of the African wilderness from intimate tented accommodation. Wake to the sounds of nature and spend evenings beneath expansive African skies.",
      accommodationImages.tanzania.camp
    ),
  
    stay(
      "Ngorongoro Highland Lodges",
      "Ngorongoro, Tanzania",
      "Nature Lodge",
      "Discover a quieter side of Tanzania in thoughtfully selected highland lodges, offering comfortable spaces and a close connection to the surrounding landscapes.",
      accommodationImages.tanzania.lodge
    ),
  
  ];
  
  // ========================================
  // 02 — BALI
  // ========================================
  
  const bali: JourneyAccommodation[] = [
  
    stay(
      "Private Tropical Villas",
      "Ubud, Bali",
      "Private Villa",
      "Discover a slower rhythm of island living in intimate villas surrounded by tropical greenery, peaceful outdoor spaces and Balinese-inspired architecture.",
      accommodationImages.bali.villa
    ),
  
    stay(
      "Forest Wellness Retreats",
      "Central Bali, Indonesia",
      "Wellness Retreat",
      "Reconnect with yourself in tranquil surroundings designed for relaxation, mindful experiences and an appreciation of Bali's natural beauty.",
      accommodationImages.bali.retreat
    ),
  
    stay(
      "Coastal Hideaways",
      "Southern Bali, Indonesia",
      "Coastal Resort",
      "Complete your island journey in comfortable coastal accommodation, with opportunities to enjoy ocean views, relaxed evenings and the beauty of southern Bali.",
      accommodationImages.bali.resort
    ),
  
  ];
  
  // ========================================
  // 03 — SWITZERLAND
  // ========================================
  
  const switzerland: JourneyAccommodation[] = [
  
    stay(
      "Traditional Alpine Chalets",
      "Interlaken, Switzerland",
      "Alpine Chalet",
      "Experience the warmth of traditional Alpine hospitality in charming accommodation surrounded by mountain landscapes and picturesque Swiss villages.",
      accommodationImages.switzerland.chalet
    ),
  
    stay(
      "Lakeside Boutique Hotels",
      "Lucerne, Switzerland",
      "Boutique Hotel",
      "Enjoy comfortable accommodation near Lucerne's historic streets and beautiful lakeside surroundings, offering a peaceful base for exploration.",
      accommodationImages.switzerland.hotel
    ),
  
    stay(
      "Mountain Hideaways",
      "Zermatt, Switzerland",
      "Mountain Lodge",
      "Unwind after a day of Alpine exploration in inviting mountain accommodation inspired by the natural character of the Swiss Alps.",
      accommodationImages.switzerland.lodge
    ),
  
  ];
  
  // ========================================
  // 04 — MALDIVES
  // ========================================
  
  const maldives: JourneyAccommodation[] = [
  
    stay(
      "Private Island Resorts",
      "North Malé Atoll, Maldives",
      "Island Resort",
      "Escape to the tranquillity of island life, where turquoise lagoons, tropical landscapes and relaxed hospitality create an extraordinary setting for your journey.",
      accommodationImages.maldives.resort
    ),
  
    stay(
      "Overwater Villa Experiences",
      "Maldives",
      "Overwater Villa",
      "Discover the distinctive experience of staying above the Indian Ocean, surrounded by uninterrupted horizons and the gentle rhythm of the sea.",
      accommodationImages.maldives.villa
    ),
  
    stay(
      "Oceanfront Wellness Retreats",
      "Baa Atoll, Maldives",
      "Luxury Retreat",
      "Enjoy a peaceful retreat inspired by the natural beauty of the Maldives, with opportunities for relaxation and meaningful moments beside the ocean.",
      accommodationImages.maldives.retreat
    ),
  
  ];
  
  // ========================================
  // 05 — NEPAL
  // ========================================
  
  const nepal: JourneyAccommodation[] = [
  
    stay(
      "Heritage Boutique Hotels",
      "Kathmandu, Nepal",
      "Heritage Hotel",
      "Discover Nepal's cultural character through comfortable city accommodation inspired by traditional architecture and local hospitality.",
      accommodationImages.nepal.hotel
    ),
  
    stay(
      "Himalayan Mountain Lodges",
      "Annapurna Region, Nepal",
      "Mountain Lodge",
      "Rest after rewarding days of exploration in simple, welcoming mountain lodges that bring you closer to the landscapes and communities of the Himalayas.",
      accommodationImages.nepal.lodge
    ),
  
    stay(
      "Traditional Village Stays",
      "Ghandruk, Nepal",
      "Village Guesthouse",
      "Experience the warmth of mountain communities through intimate village accommodation and a deeper connection with everyday Himalayan life.",
      accommodationImages.nepal.mountainStay
    ),
  
  ];
  
  // ========================================
  // 06 — ITALY
  // ========================================
  
  const italy: JourneyAccommodation[] = [
  
    stay(
      "Historic City Residences",
      "Rome, Italy",
      "Heritage Boutique Hotel",
      "Discover the timeless character of Italy through elegant accommodation near historic neighbourhoods, cultural landmarks and vibrant city streets.",
      accommodationImages.italy.hotel
    ),
  
    stay(
      "Tuscan Countryside Villas",
      "Tuscany, Italy",
      "Countryside Villa",
      "Slow down in the Italian countryside, surrounded by rolling landscapes, traditional architecture and the understated charm of rural Tuscany.",
      accommodationImages.italy.villa
    ),
  
    stay(
      "Mediterranean Hideaways",
      "Liguria, Italy",
      "Coastal Boutique Hotel",
      "Experience the relaxed character of the Italian coastline from intimate accommodation inspired by the region's colourful villages and Mediterranean landscapes.",
      accommodationImages.italy.boutique
    ),
  
  ];
  
  // ========================================
  // 07 — KENYA
  // ========================================
  
  const kenya: JourneyAccommodation[] = [
  
    stay(
      "Savannah Safari Lodges",
      "Amboseli, Kenya",
      "Safari Lodge",
      "Discover accommodation inspired by the open landscapes of Kenya, offering a comfortable retreat after unforgettable wildlife encounters.",
      accommodationImages.kenya.lodge
    ),
  
    stay(
      "Maasai Mara Wilderness Camps",
      "Maasai Mara, Kenya",
      "Tented Safari Camp",
      "Stay close to nature in intimate wilderness camps, where evenings beneath the stars become an essential part of the safari experience.",
      accommodationImages.kenya.camp
    ),
  
    stay(
      "Lakeside Nature Retreats",
      "Lake Nakuru, Kenya",
      "Nature Retreat",
      "Enjoy a peaceful setting near Kenya's remarkable natural landscapes, with comfortable spaces to relax between guided wildlife experiences.",
      accommodationImages.kenya.retreat
    ),
  
  ];
  
  // ========================================
  // 08 — THAILAND
  // ========================================
  
  const thailand: JourneyAccommodation[] = [
  
    stay(
      "Urban Boutique Residences",
      "Bangkok, Thailand",
      "Boutique Hotel",
      "Experience Thailand's energetic capital from comfortable accommodation that provides a relaxing base for cultural discoveries and city exploration.",
      accommodationImages.thailand.hotel
    ),
  
    stay(
      "Northern Cultural Retreats",
      "Chiang Mai, Thailand",
      "Cultural Retreat",
      "Discover a more peaceful rhythm in northern Thailand, with accommodation inspired by tropical landscapes and the region's distinctive cultural character.",
      accommodationImages.thailand.retreat
    ),
  
    stay(
      "Tropical Coastal Resorts",
      "Krabi and Phuket, Thailand",
      "Beach Resort",
      "End your journey surrounded by the natural beauty of Thailand's coastline, with relaxed spaces for enjoying tropical landscapes and island experiences.",
      accommodationImages.thailand.resort
    ),
  
  ];
  
  // ========================================
  // 09 — ICELAND
  // ========================================
  
  const iceland: JourneyAccommodation[] = [
  
    stay(
      "Nordic Boutique Hotels",
      "Reykjavik, Iceland",
      "Boutique Hotel",
      "Discover the simplicity and warmth of Nordic hospitality in comfortable accommodation, providing an inviting base for exploring Iceland's capital.",
      accommodationImages.iceland.hotel
    ),
  
    stay(
      "Remote Wilderness Cabins",
      "South Coast, Iceland",
      "Wilderness Cabin",
      "Experience Iceland's extraordinary landscapes from intimate accommodation surrounded by open countryside and the quiet beauty of the natural environment.",
      accommodationImages.iceland.cabin
    ),
  
    stay(
      "Glacial Landscape Lodges",
      "Southeast Iceland",
      "Nature Lodge",
      "Rest in thoughtfully selected accommodation near Iceland's dramatic southeastern landscapes, where mountains, glaciers and open horizons define the journey.",
      accommodationImages.iceland.lodge
    ),
  
  ];
  
  // ========================================
  // ACCOMMODATION COLLECTION
  // ========================================
  
  export const accommodations: Record<
    string,
    JourneyAccommodation[]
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
  // GET ACCOMMODATION BY JOURNEY SLUG
  // ========================================
  
  export function getAccommodationBySlug(
    slug: string
  ): JourneyAccommodation[] {
    return accommodations[slug] ?? [];
  }