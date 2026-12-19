import { tours } from "./tours";

import type {
  JourneyAccommodation,
} from "../types/tour";

// ========================================
// STAY COLLECTION TYPE
// ========================================

export interface StayCollectionItem
  extends JourneyAccommodation {
  id: string;
  destination: string;
  destinationSlug: string;
  country: string;
  region: string;
  journeyTitle: string;
  journeySlug: string;
}

// ========================================
// COMPLETE ACCOMMODATION COLLECTION
// ========================================

export const stayCollection: StayCollectionItem[] =
  tours.flatMap((tour) =>
    tour.accommodation.map(
      (accommodation, index) => ({
        ...accommodation,

        id: `${tour.slug}-stay-${index + 1}`,

        destination: tour.destination,

        destinationSlug: tour.destinationSlug,

        country: tour.country,

        region: tour.region,

        journeyTitle: tour.title,

        journeySlug: tour.slug,
      })
    )
  );

// ========================================
// DESTINATION FILTERS
// ========================================

export const stayDestinations = [
  "All Destinations",

  ...Array.from(
    new Set(
      stayCollection.map(
        (stay) => stay.destination
      )
    )
  ),
];

// ========================================
// ACCOMMODATION TYPE FILTERS
// ========================================

export const stayTypes = [
  "All Stay Types",

  ...Array.from(
    new Set(
      stayCollection.map(
        (stay) => stay.type
      )
    )
  ).sort(),
];

// ========================================
// GET ALL STAYS
// ========================================

export function getAllStays() {
  return stayCollection;
}

// ========================================
// GET STAY BY UNIQUE ID
// ========================================

export function getStayById(
  id: string
): StayCollectionItem | undefined {
  return stayCollection.find(
    (stay) => stay.id === id
  );
}

// ========================================
// GET STAYS BY DESTINATION
// ========================================

export function getStaysByDestination(
  destinationSlug: string
) {
  return stayCollection.filter(
    (stay) =>
      stay.destinationSlug === destinationSlug
  );
}

// ========================================
// GET STAYS BY JOURNEY
// ========================================

export function getStaysByJourney(
  journeySlug: string
) {
  return stayCollection.filter(
    (stay) =>
      stay.journeySlug === journeySlug
  );
}

// ========================================
// GET STAYS BY TYPE
// ========================================

export function getStaysByType(
  type: string
) {
  return stayCollection.filter(
    (stay) => stay.type === type
  );
}