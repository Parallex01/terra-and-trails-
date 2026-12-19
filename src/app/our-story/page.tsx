import type { Metadata } from "next";

import StoryHero from "../../components/about/StoryHero";

import OurBeginning from "../../components/about/OurBeginning";

import BrandMeaning from "../../components/about/BrandMeaning";

import TravelPhilosophy from "../../components/about/TravelPhilosophy";

import {
  storyImages,
} from "../../config/story-images";

// ========================================
// PAGE METADATA
// ========================================

export const metadata: Metadata = {
  title: "Our Story",

  description:
    "Discover the philosophy behind Terra & Trails. Inspired by curiosity, extraordinary landscapes, meaningful encounters and a deeper way to experience the world.",

  openGraph: {
    title:
      "Our Story | Terra & Trails",

    description:
      "Born from curiosity. Inspired by the world. Discover the story behind Terra & Trails.",

    images: [
      {
        url:
          storyImages.hero.desktop,

        alt:
          "Terra & Trails — Our Story",
      },
    ],
  },
};

// ========================================
// OUR STORY PAGE
// ========================================

export default function OurStoryPage() {
  return (
    <main>

      {/* 01 — Cinematic Story Hero */}

      <StoryHero />

      {/* 02 — Our Beginning */}

      <OurBeginning />

      {/* 03 — Brand Meaning */}

      <BrandMeaning />

      {/* 04 — Travel Philosophy */}

      <TravelPhilosophy />

      {/* 05 — Story Gallery */}

      {/* 06 — Our Difference */}

      {/* 07 — Story CTA */}

    </main>
  );
}