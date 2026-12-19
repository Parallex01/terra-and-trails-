"use client";

import { useState } from "react";

import AtlasMap from "./AtlasMap";

import Container from "../ui/Container";

import {
  ATLAS_CONFIG,
  ATLAS_CONTENT,
  ATLAS_REGIONS,
  ATLAS_REGION_ORDER,
  getDefaultAtlasView,
  getAtlasRegionView,
} from "../../config/atlas";

import type {
  AtlasRegion,
  AtlasView,
} from "../../config/atlas";

import {
  getAtlasDestinations,
  getAtlasDestinationsByRegion,
} from "../../data/destinations";

import type {
  Destination,
} from "../../types/destination";

export default function DestinationAtlas() {

  const allDestinations = getAtlasDestinations();

  const [activeRegion, setActiveRegion] =
    useState<AtlasRegion>("All Destinations");

  const [activeDestination, setActiveDestination] =
    useState<Destination | null>(
      allDestinations.find(
        (destination) =>
          destination.id ===
          ATLAS_CONFIG.defaultDestinationId
      ) ??
        allDestinations[0] ??
        null
    );

  const [view, setView] = useState<AtlasView>(
    getDefaultAtlasView
  );

  const visibleDestinations =
    getAtlasDestinationsByRegion(activeRegion);

  // ========================================
  // REGION SELECTION
  // ========================================

  function handleRegionChange(region: AtlasRegion) {

    setActiveRegion(region);

    setView(getAtlasRegionView(region));

    const regionDestinations =
      getAtlasDestinationsByRegion(region);

    setActiveDestination((previous) => {

      if (
        previous &&
        regionDestinations.some(
          (destination) =>
            destination.id === previous.id
        )
      ) {
        return previous;
      }

      return regionDestinations[0] ?? null;

    });

  }

  // ========================================
  // DESTINATION SELECTION
  // ========================================

  function handleDestinationSelect(
    destination: Destination
  ) {
    setActiveDestination(destination);
  }

  return (

    <section
      id="explore-destinations"
      className="section-padding bg-forest text-ivory"
    >

      <Container>

        {/* Section Heading */}

        <div className="mx-auto mb-14 max-w-4xl text-center">

          <div className="mb-6 flex items-center justify-center gap-4">

            <span className="h-px w-10 bg-gold/50" />

            <p className="text-xs uppercase tracking-[0.25em] text-gold">

              {ATLAS_CONTENT.eyebrow}

            </p>

            <span className="h-px w-10 bg-gold/50" />

          </div>

          <h2 className="font-serif text-[clamp(3rem,7vw,7rem)] leading-none">

            {ATLAS_CONTENT.title}

            <span className="block italic text-gold">

              {ATLAS_CONTENT.italicTitle}

            </span>

          </h2>

          <p className="mx-auto mt-7 max-w-2xl font-serif text-xl italic leading-relaxed text-ivory/70 md:text-2xl">

            {ATLAS_CONTENT.description}

          </p>

        </div>

        {/* Region Navigation */}

        <div className="mb-8 flex flex-wrap items-center justify-center gap-3">

          {ATLAS_REGION_ORDER.map((region) => (

            <button
              key={region}
              type="button"
              aria-pressed={activeRegion === region}
              onClick={() => handleRegionChange(region)}
              className={`border px-5 py-3 text-xs uppercase tracking-[0.12em] transition-all duration-300 md:px-7 ${
                activeRegion === region
                  ? "border-gold bg-gold text-dark"
                  : "border-gold/20 text-ivory/70 hover:border-gold hover:text-gold"
              }`}
            >

              {ATLAS_REGIONS[region].label}

            </button>

          ))}

        </div>

        {/* Interactive Map */}

        <AtlasMap
          destinations={visibleDestinations}
          activeDestination={activeDestination}
          view={view}
          onViewChange={setView}
          onDestinationSelect={handleDestinationSelect}
        />

        {/* Selected Destination Information */}

        {activeDestination && (

          <div
            aria-live="polite"
            className="mt-8 flex flex-col gap-5 border border-gold/20 bg-[#10251f] p-7 md:flex-row md:items-center md:justify-between"
          >

            <div>

              <p className="text-xs uppercase tracking-[0.2em] text-gold">

                Selected Destination

              </p>

              <h3 className="mt-3 font-serif text-4xl">

                {activeDestination.name}

              </h3>

              <p className="mt-2 font-serif text-xl italic text-ivory/60">

                {activeDestination.tagline}

              </p>

            </div>

            <a
              href={`/destinations/${activeDestination.slug}/`}
              className="inline-flex items-center justify-center border border-gold px-7 py-4 text-xs uppercase tracking-widest text-gold transition-colors hover:bg-gold hover:text-dark"
            >

              Explore Destination

            </a>

          </div>

        )}

      </Container>

    </section>

  );
}