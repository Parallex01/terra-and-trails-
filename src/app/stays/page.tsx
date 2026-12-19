import type { Metadata } from "next";

import StayHero from "../../components/stay/StayHero";

import StayGrid from "../../components/stay/StayGrid";

import StayCTA from "../../components/stay/StayCTA";

// ========================================
// PAGE METADATA
// ========================================

export const metadata: Metadata = {

  title: "Luxury Stays",

  description:
    "Discover extraordinary accommodation with Terra & Trails, from wilderness lodges and private island resorts to alpine chalets, boutique hotels and secluded retreats.",

};

// ========================================
// LUXURY STAYS PAGE
// ========================================

export default function StaysPage() {

  return (

    <main>

      <StayHero />

      <StayGrid />

      <StayCTA />

    </main>

  );
}