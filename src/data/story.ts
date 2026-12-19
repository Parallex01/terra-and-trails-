import {
    storyImages,
  } from "../config/story-images";
  
  // ========================================
  // TRAVEL PHILOSOPHY TYPE
  // ========================================
  
  export interface TravelPhilosophyItem {
    id: string;
  
    number: string;
  
    title: string;
  
    subtitle: string;
  
    description: string;
  
    detail: string;
  
    quote: string;
  
    image: string;
  
    imageAlt: string;
  
    imagePosition: string;
  
    imageCaption: string;
  
    principles: string[];
  }
  
  // ========================================
  // TRAVEL PHILOSOPHY DATA
  // ========================================
  
  export const travelPhilosophies:
    TravelPhilosophyItem[] = [
      {
        id: "beyond-the-ordinary",
  
        number: "01",
  
        title: "Beyond the Ordinary",
  
        subtitle: "Discover Differently",
  
        description:
          "The most memorable journeys often begin where the familiar ends.",
  
        detail:
          "We believe travel should be about more than visiting popular landmarks. It should invite you to explore unfamiliar landscapes, discover quieter corners of the world and experience destinations from a different perspective.",
  
        quote:
          "The extraordinary often lies just beyond the familiar.",
  
        image:
          storyImages.philosophy.adventure,
  
        imageAlt:
          "Travellers exploring a remote natural landscape",
  
        imagePosition: "center",
  
        imageCaption:
          "Beyond the familiar",
  
        principles: [
          "Unexplored landscapes",
          "Authentic experiences",
          "Curiosity-led discovery",
        ],
      },
  
      {
        id: "entirely-personal",
  
        number: "02",
  
        title: "Entirely Personal",
  
        subtitle: "Your Journey, Your Way",
  
        description:
          "No two travellers are alike. Their journeys should not be either.",
  
        detail:
          "Travel should reflect your interests, aspirations and individual pace. Whether you seek adventure, tranquillity, cultural discovery or simply time away, the journey should feel like your own.",
  
        quote:
          "The best journeys are the ones that feel entirely yours.",
  
        image:
          storyImages.philosophy.personal,
  
        imageAlt:
          "An independent journey through a scenic landscape",
  
        imagePosition: "center",
  
        imageCaption:
          "Freedom to explore",
  
        principles: [
          "Individual preferences",
          "Flexible exploration",
          "Personal discovery",
        ],
      },
  
      {
        id: "travel-thoughtfully",
  
        number: "03",
  
        title: "Travel Thoughtfully",
  
        subtitle: "Respect the World",
  
        description:
          "The places we explore deserve the same care and respect that inspire us to visit them.",
  
        detail:
          "Thoughtful travel begins with awareness. We value respect for natural environments, local traditions and the communities that make each destination unique. Exploration should encourage appreciation rather than consumption.",
  
        quote:
          "Explore with curiosity. Leave with appreciation.",
  
        image:
          storyImages.philosophy.nature,
  
        imageAlt:
          "Sunlight filtering through a lush natural forest",
  
        imagePosition: "center",
  
        imageCaption:
          "In harmony with nature",
  
        principles: [
          "Environmental awareness",
          "Respect for local cultures",
          "Mindful exploration",
        ],
      },
  
      {
        id: "meaningful-connections",
  
        number: "04",
  
        title: "Meaningful Connections",
  
        subtitle: "Experience More Deeply",
  
        description:
          "The true richness of travel is found in the connections we make along the way.",
  
        detail:
          "Beyond landscapes and beautiful destinations, travel offers opportunities to understand different cultures, appreciate unfamiliar traditions and develop a deeper connection with the world around us.",
  
        quote:
          "Places become memories. Connections become stories.",
  
        image:
          storyImages.philosophy.culture,
  
        imageAlt:
          "Cultural architecture surrounded by a tropical landscape",
  
        imagePosition: "center",
  
        imageCaption:
          "Closer to the world",
  
        principles: [
          "Cultural appreciation",
          "Shared experiences",
          "Lasting memories",
        ],
      },
    ];