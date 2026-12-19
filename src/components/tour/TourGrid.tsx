"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "motion/react";

import {
  Compass,
  RotateCcw,
} from "lucide-react";

import Container from "../ui/Container";

import TourCard from "./TourCard";
import TourFilter from "./TourFilter";

import { tours } from "../../data/tours";

import type {
  JourneyFilterCategory,
  JourneyDurationFilter,
} from "../../data/tours";

// ========================================
// JOURNEY COLLECTION
// ========================================

export default function TourGrid() {

  const [activeCategory, setActiveCategory] =
    useState<JourneyFilterCategory>(
      "All Journeys"
    );

  const [activeDuration, setActiveDuration] =
    useState<JourneyDurationFilter>("all");

  // ======================================
  // FILTER LOGIC
  // ======================================

  const filteredTours = useMemo(() => {

    return tours.filter((tour) => {

      const matchesCategory =
        activeCategory === "All Journeys" ||
        tour.category === activeCategory;

      let matchesDuration = true;

      switch (activeDuration) {

        case "short":

          matchesDuration =
            tour.duration <= 7;

          break;

        case "medium":

          matchesDuration =
            tour.duration >= 8 &&
            tour.duration <= 10;

          break;

        case "long":

          matchesDuration =
            tour.duration >= 11;

          break;

        default:

          matchesDuration = true;

      }

      return (
        matchesCategory &&
        matchesDuration
      );

    });

  }, [
    activeCategory,
    activeDuration,
  ]);

  // ======================================
  // RESET FILTERS
  // ======================================

  function resetFilters() {

    setActiveCategory("All Journeys");

    setActiveDuration("all");

  }

  return (

    <section
      id="journey-collection"
      className="section-padding bg-ivory text-forest"
    >

      <Container>

        {/* ==================================
            COLLECTION HEADING
        ================================== */}

        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <div>

            <div className="mb-6 flex items-center gap-4">

              <span className="h-px w-10 bg-forest/40" />

              <p className="text-xs uppercase tracking-[0.25em] text-forest/60">

                01 — The Signature Collection

              </p>

            </div>

            <h2 className="font-serif text-[clamp(3.5rem,6vw,6.5rem)] leading-[0.95] tracking-tight">

              Journeys that

              <span className="block italic">

                stay with you.

              </span>

            </h2>

          </div>

          <p className="max-w-md font-serif text-xl italic leading-relaxed text-charcoal/70 md:text-2xl">

            From the untamed wilderness of Africa
            to the quiet beauty of remote islands,
            discover thoughtfully curated journeys
            beyond the ordinary.

          </p>

        </div>

        {/* ==================================
            JOURNEY FILTERS
        ================================== */}

        <TourFilter
          activeCategory={activeCategory}
          activeDuration={activeDuration}
          onCategoryChange={setActiveCategory}
          onDurationChange={setActiveDuration}
          onReset={resetFilters}
          resultCount={filteredTours.length}
        />

        {/* ==================================
            JOURNEY CARDS
        ================================== */}

        {filteredTours.length > 0 ? (

          <motion.div
            layout
            className="mt-10 grid grid-cols-1 gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3 xl:gap-x-10 xl:gap-y-20"
          >

            <AnimatePresence mode="popLayout">

              {filteredTours.map((tour, index) => (

                <TourCard
                  key={tour.id}
                  tour={tour}
                  index={index}
                />

              ))}

            </AnimatePresence>

          </motion.div>

        ) : (

          /* ==================================
              EMPTY FILTER STATE
          ================================== */

          <div className="flex min-h-[350px] flex-col items-center justify-center px-5 py-20 text-center">

            <Compass
              size={60}
              strokeWidth={0.8}
              className="mb-7 text-forest/40"
            />

            <h3 className="font-serif text-4xl text-forest">

              A different direction.

            </h3>

            <p className="mt-4 max-w-md font-serif text-xl italic text-charcoal/60">

              No journeys match your current filters.
              Explore another travel style or duration
              to discover your next adventure.

            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-8 inline-flex cursor-pointer items-center gap-4 border border-forest px-7 py-4 text-xs uppercase tracking-[0.15em] text-forest transition-colors hover:bg-forest hover:text-ivory"
            >

              <RotateCcw size={15} />

              Explore All Journeys

            </button>

          </div>

        )}

        {/* ==================================
            COLLECTION FOOTNOTE
        ================================== */}

        <div className="mt-16 flex flex-col justify-between gap-5 border-t border-forest/15 pt-7 sm:flex-row sm:items-center">

          <p className="text-[10px] uppercase tracking-[0.2em] text-forest/50">

            The Terra & Trails Collection

          </p>

          <p className="font-serif text-lg italic text-forest/60">

            Extraordinary journeys. Unforgettable memories.

          </p>

        </div>

      </Container>

    </section>

  );
}