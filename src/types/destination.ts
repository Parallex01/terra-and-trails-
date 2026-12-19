export type DestinationRegion =
  | "Africa"
  | "Asia"
  | "Europe"
  | "Islands";

export type Coordinates = [
  longitude: number,
  latitude: number
];

export interface Destination {
  // Basic Information
  id: number;
  slug: string;
  name: string;
  country: string;
  region: DestinationRegion;

  // Editorial Content
  tagline: string;
  description: string;
  overview: string;

  // Images
  image: string;
  position?: string;

  // Travel Information
  bestTime: string;
  idealDuration: string;
  experiences: string[];
  highlights: string[];

  // Featured Destination
  featured: boolean;

  // Explorer's Atlas
  coordinates?: Coordinates;
  coordinateLabel?: string;
  mapLabel?: string;
  elevation?: string;
  continent?: string;
}