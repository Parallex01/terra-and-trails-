import type { Metadata } from "next";

import TourHero from "../../components/tour/TourHero";

import TourGrid from "../../components/tour/TourGrid";

import BespokeJourneys from "../../components/tour/BespokeJourneys";

// ========================================
// PAGE METADATA
// ========================================

export const metadata: Metadata = {
  title: "Journeys",

  description:
    "Discover extraordinary travel journeys, wilderness expeditions, cultural adventures, luxury escapes and personalised travel experiences with Terra & Trails.",
};

// ========================================
// JOURNEYS PAGE
// ========================================

export default function JourneysPage() {
  return (

    <main>

      {/* Cinematic Hero */}

      <TourHero />

      {/* Interactive Journey Collection */}

      <TourGrid />

      {/* Personalised Journey Planner */}

      <BespokeJourneys />

    </main>

  );
}