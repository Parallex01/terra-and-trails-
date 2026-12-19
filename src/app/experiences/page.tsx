import type { Metadata } from "next";

import ExperienceHero from "../../components/experience/ExperienceHero";

import ExperienceGrid from "../../components/experience/ExperienceGrid";

export const metadata: Metadata = {
  title: "Experiences",

  description:
    "Discover extraordinary wildlife encounters, mountain adventures, cultural discoveries, wellness retreats and personalised travel experiences with Terra & Trails.",
};

export default function ExperiencesPage() {
  return (
    <main>

      {/* ==================================
          01 — CINEMATIC HERO
      ================================== */}

      <ExperienceHero />

      {/* ==================================
          02 — EXPERIENCE COLLECTION
      ================================== */}

      <ExperienceGrid />

      {/* ==================================
          03 — PERSONALISED EXPERIENCE CTA
          Upcoming Section
      ================================== */}

    </main>
  );
}