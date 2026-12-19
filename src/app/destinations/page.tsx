import type { Metadata } from "next";

import DestinationHero from "../../components/destination/DestinationHero";

import DestinationAtlas from "../../components/destination/DestinationAtlas";

export const metadata: Metadata = {
  title: "Destinations",

  description:
    "Discover extraordinary destinations across Africa, Asia, Europe and the world's most beautiful islands with Terra & Trails.",
};

export default function DestinationsPage() {
  return (
    <main>

      <DestinationHero />

      <DestinationAtlas />

    </main>
  );
}