"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  BedDouble,
  RotateCcw,
} from "lucide-react";

import {
  AnimatePresence,
} from "motion/react";

import Container from "../ui/Container";

import StayCard from "./StayCard";
import StayFilter from "./StayFilter";

import {
  stayCollection,
} from "../../data/stay-collection";

export default function StayGrid() {

  // ======================================
  // FILTER STATES
  // ======================================

  const [
    activeDestination,
    setActiveDestination,
  ] = useState("All Destinations");

  const [
    activeType,
    setActiveType,
  ] = useState("All Stay Types");

  const [
    searchQuery,
    setSearchQuery,
  ] = useState("");

  // ======================================
  // FILTER ACCOMMODATION COLLECTION
  // ======================================

  const filteredStays = useMemo(() => {

    const query =
      searchQuery.trim().toLowerCase();

    return stayCollection.filter((stay) => {

      const matchesDestination =

        activeDestination ===
          "All Destinations" ||

        stay.destination ===
          activeDestination;

      const matchesType =

        activeType ===
          "All Stay Types" ||

        stay.type === activeType;

      const searchableContent = [

        stay.name,

        stay.location,

        stay.destination,

        stay.country,

        stay.type,

        stay.description,

        stay.journeyTitle,

      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch =

        !query ||

        searchableContent.includes(query);

      return (
        matchesDestination &&
        matchesType &&
        matchesSearch
      );

    });

  }, [
    activeDestination,
    activeType,
    searchQuery,
  ]);

  // ======================================
  // RESET FILTERS
  // ======================================

  function resetFilters() {

    setActiveDestination(
      "All Destinations"
    );

    setActiveType(
      "All Stay Types"
    );

    setSearchQuery("");

  }

  return (

    <section
      id="stay-collection"
      className="bg-ivory text-forest"
    >

      <Container className="section-padding">

        {/* ==================================
            SECTION HEADER
        ================================== */}

        <div className="mb-14 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">

          <div>

            <div className="mb-6 flex items-center gap-4">

              <span className="h-px w-10 bg-[#8c7046]" />

              <p className="text-[10px] uppercase tracking-[0.2em] text-[#8c7046]">

                01 — The Stay Collection

              </p>

            </div>

            <h2 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[0.9] tracking-tight">

              Find your kind

              <span className="mt-2 block italic text-[#8c7046]">

                of escape.

              </span>

            </h2>

          </div>

          <p className="max-w-md font-serif text-xl italic leading-relaxed text-charcoal/65 md:text-2xl">

            Every place has a character
            of its own. Discover stays
            that bring you closer to the
            extraordinary spirit of each
            destination.

          </p>

        </div>

        {/* ==================================
            ACCOMMODATION FILTERS
        ================================== */}

        <StayFilter
          activeDestination={
            activeDestination
          }
          activeType={activeType}
          searchQuery={searchQuery}
          resultCount={filteredStays.length}
          totalCount={stayCollection.length}
          onDestinationChange={
            setActiveDestination
          }
          onTypeChange={setActiveType}
          onSearchChange={setSearchQuery}
          onReset={resetFilters}
        />

        {/* ==================================
            ACCOMMODATION GRID
        ================================== */}

        {filteredStays.length > 0 ? (

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">

            <AnimatePresence mode="sync">

              {filteredStays.map(
                (stay, index) => (

                  <StayCard
                    key={stay.id}
                    stay={stay}
                    index={index}
                  />

                )
              )}

            </AnimatePresence>

          </div>

        ) : (

          /* Empty State */

          <div className="flex min-h-[380px] flex-col items-center justify-center border border-forest/15 px-6 py-16 text-center">

            <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border border-forest/20">

              <BedDouble
                size={34}
                strokeWidth={1}
                className="text-[#8c7046]"
              />

            </div>

            <h3 className="font-serif text-4xl text-forest">

              No stays found.

            </h3>

            <p className="mt-4 max-w-md text-sm leading-relaxed text-charcoal/60">

              Try another destination,
              accommodation type or search
              term to discover more places
              to stay.

            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-7 inline-flex items-center gap-3 bg-forest px-6 py-4 text-[10px] uppercase tracking-wider text-ivory"
            >

              <RotateCcw size={15} />

              Explore All Stays

            </button>

          </div>

        )}

        {/* ==================================
            ACCOMMODATION DISCLAIMER
        ================================== */}

        <div className="mt-12 border-t border-forest/15 pt-7">

          <p className="max-w-3xl text-xs leading-relaxed text-charcoal/50">

            Accommodation categories and
            photographs are representative.
            Specific properties, facilities,
            room categories and availability
            are confirmed during personalised
            journey planning.

          </p>

        </div>

      </Container>

    </section>

  );
}