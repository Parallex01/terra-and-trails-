// ========================================
// EXPERIENCE CATEGORIES
// ========================================

export type ExperienceCategory =
  | "Wildlife & Safari"
  | "Trekking & Adventure"
  | "Culture & Heritage"
  | "Wellness & Rejuvenation"
  | "Ocean & Islands"
  | "Photography & Nature"
  | "Culinary Experiences"
  | "Luxury & Private Experiences";

// ========================================
// EXPERIENCE DIFFICULTY
// ========================================

export type ExperienceDifficulty =
  | "Easy"
  | "Moderate"
  | "Challenging";

// ========================================
// EXPERIENCE CATEGORY INFORMATION
// ========================================

export interface ExperienceCategoryInfo {
  id: string;
  name: ExperienceCategory;
  shortName: string;
  description: string;
  image: string;
}

// ========================================
// EXPERIENCE HIGHLIGHT
// ========================================

export interface ExperienceHighlight {
  title: string;
  description: string;
}

// ========================================
// MAIN EXPERIENCE INTERFACE
// ========================================

export interface Experience {
  id: number;

  slug: string;

  title: string;

  subtitle: string;

  category: ExperienceCategory;

  destination: string;

  destinationSlug: string;

  country: string;

  region: string;

  description: string;

  overview: string;

  duration: string;

  difficulty: ExperienceDifficulty;

  groupSize: string;

  bestTime: string;

  image: string;

  heroImage: string;

  position?: string;

  gallery: string[];

  highlights: ExperienceHighlight[];

  inclusions: string[];

  exclusions: string[];

  relatedJourneySlugs: string[];

  featured: boolean;

  badge?: string;
}