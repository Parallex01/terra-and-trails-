export type JourneyCategory =
  | "Wildlife"
  | "Adventure"
  | "Luxury"
  | "Culture"
  | "Wellness"
  | "Exploration";

export type JourneyDifficulty =
  | "Easy"
  | "Moderate"
  | "Challenging";

export interface ItineraryDay {
  day: number;
  title: string;
  location: string;
  description: string;
  activities: string[];
  image?: string;
  accommodation?: string;
  meals?: string[];
}

export interface JourneyLocation {
  name: string;
  coordinates: [number, number];
  description?: string;
}

export interface JourneyAccommodation {
  name: string;
  location: string;
  type: string;
  description: string;
  image: string;
}

export interface Tour {
  id: number;
  slug: string;

  // Basic Information
  title: string;
  subtitle: string;
  destination: string;
  destinationSlug: string;
  country: string;
  region: string;

  // Journey Classification
  category: JourneyCategory;
  duration: number;
  nights: number;
  difficulty: JourneyDifficulty;
  groupSize: string;
  bestTime: string;

  // Content
  description: string;
  overview: string;
  highlights: string[];

  // Images
  image: string;
  heroImage: string;
  position?: string;
  gallery: string[];

  // Journey Details
  itinerary: ItineraryDay[];
  route: JourneyLocation[];
  accommodation: JourneyAccommodation[];

  // Package Information
  inclusions: string[];
  exclusions: string[];

  // Display Settings
  featured: boolean;
  signature: boolean;
  badge?: string;
}