"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  ArrowDown,
  ChevronDown,
  Compass,
  MapPin,
  RotateCcw,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  experiences,
  experienceDestinations,
} from "../../data/experiences";

import type {
  ExperienceFilterCategory,
} from "../../data/experiences";

import Container from "../ui/Container";

import ExperienceNavigation from "./ExperienceNavigation";
import ExperienceCard from "./ExperienceCard";

// ========================================
// GRID CONFIGURATION
// ========================================

const INITIAL_VISIBLE_COUNT = 9;
const LOAD_MORE_COUNT = 6;

export default function ExperienceGrid() {
  const reduceMotion = useReducedMotion();

  // ======================================
  // FILTER STATES
  // ======================================

  const [activeCategory, setActiveCategory] =
    useState<ExperienceFilterCategory>(
      "All Experiences"
    );

  const [activeDestination, setActiveDestination] =
    useState("All Destinations");

  const [visibleCount, setVisibleCount] =
    useState(INITIAL_VISIBLE_COUNT);

  // ======================================
  // FILTER EXPERIENCES
  // ======================================

  const filteredExperiences = useMemo(() => {
    return experiences.filter((experience) => {
      const matchesCategory =
        activeCategory === "All Experiences" ||
        experience.category === activeCategory;

      const matchesDestination =
        activeDestination === "All Destinations" ||
        experience.destination === activeDestination;

      return matchesCategory && matchesDestination;
    });
  }, [activeCategory, activeDestination]);

  // ======================================
  // VISIBLE EXPERIENCES
  // ======================================

  const visibleExperiences =
    filteredExperiences.slice(0, visibleCount);

  const remainingExperiences = Math.max(
    0,
    filteredExperiences.length -
      visibleExperiences.length
  );

  // ======================================
  // CATEGORY CHANGE
  // ======================================

  function handleCategoryChange(
    category: ExperienceFilterCategory
  ) {
    setActiveCategory(category);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }

  // ======================================
  // DESTINATION CHANGE
  // ======================================

  function handleDestinationChange(
    destination: string
  ) {
    setActiveDestination(destination);
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }

  // ======================================
  // RESET FILTERS
  // ======================================

  function resetFilters() {
    setActiveCategory("All Experiences");
    setActiveDestination("All Destinations");
    setVisibleCount(INITIAL_VISIBLE_COUNT);
  }

  // ======================================
  // LOAD MORE EXPERIENCES
  // ======================================

  function loadMore() {
    setVisibleCount(
      (previous) => previous + LOAD_MORE_COUNT
    );
  }

  return (
    <section
      id="experience-collection"
      className="
        section-padding
        bg-ivory text-forest
      "
    >
      <Container>

        {/* ==================================
            SECTION HEADING
        ================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 25,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="
            mx-auto mb-14
            max-w-3xl text-center
            lg:mb-20
          "
        >
          {/* Eyebrow */}

          <div
            className="
              mb-6 flex items-center
              justify-center gap-4
            "
          >
            <span className="h-px w-8 bg-[#947649]" />

            <p
              className="
                text-[10px] font-medium
                uppercase tracking-[0.25em]
                text-[#947649]
                sm:text-xs
              "
            >
              01 — The Experience Collection
            </p>

            <span className="h-px w-8 bg-[#947649]" />
          </div>

          {/* Main Heading */}

          <h2
            className="
              font-serif
              text-[clamp(3rem,5.5vw,5.5rem)]
              leading-[1.05]
              tracking-[-0.025em]
              text-forest
            "
          >
            Find what moves you.

            <span
              className="
                block italic
                text-[#947649]
              "
            >
              Explore your way.
            </span>
          </h2>

          {/* Description */}

          <p
            className="
              mx-auto mt-7
              max-w-xl
              text-sm leading-[1.9]
              text-charcoal/65
              sm:text-base
            "
          >
            Whether you seek the thrill of the
            wilderness, the tranquillity of a
            secluded retreat or the richness of
            another culture, discover experiences
            that speak to your spirit of adventure.
          </p>
        </motion.div>

        {/* ==================================
            CATEGORY NAVIGATION
        ================================== */}

        <ExperienceNavigation
          activeCategory={activeCategory}
          onCategoryChange={handleCategoryChange}
          onReset={resetFilters}
          resultCount={filteredExperiences.length}
        />

        {/* ==================================
            DESTINATION FILTER
        ================================== */}

        <div
          className="
            mt-8 flex flex-col
            justify-between gap-5
            sm:flex-row sm:items-center
          "
        >
          <div>
            <p
              className="
                text-[10px] uppercase
                tracking-[0.2em]
                text-[#947649]
              "
            >
              Discover Somewhere Extraordinary
            </p>

            <h3
              className="
                mt-2 font-serif
                text-3xl text-forest
              "
            >
              {activeCategory === "All Experiences"
                ? "All Experiences"
                : activeCategory}
            </h3>
          </div>

          {/* Destination Select */}

          <div className="relative w-full sm:w-[260px]">

            <MapPin
              size={17}
              strokeWidth={1.4}
              className="
                pointer-events-none
                absolute left-4 top-1/2
                -translate-y-1/2
                text-[#947649]
              "
            />

            <select
              aria-label="Filter by destination"
              value={activeDestination}
              onChange={(event) =>
                handleDestinationChange(
                  event.target.value
                )
              }
              className="
                w-full cursor-pointer
                appearance-none
                border border-forest/20
                bg-transparent
                py-4 pl-11 pr-10
                text-xs font-medium
                text-forest
                outline-none
                transition-colors
                hover:border-[#947649]
                focus:border-[#947649]
              "
            >
              {experienceDestinations.map(
                (destination) => (
                  <option
                    key={destination}
                    value={destination}
                  >
                    {destination}
                  </option>
                )
              )}
            </select>

            <ChevronDown
              size={15}
              strokeWidth={1.4}
              className="
                pointer-events-none
                absolute right-4 top-1/2
                -translate-y-1/2
                text-[#947649]
              "
            />
          </div>
        </div>

        {/* ==================================
            EXPERIENCE CARDS
        ================================== */}

        {filteredExperiences.length > 0 ? (
          <>
            <motion.div
              layout={!reduceMotion}
              className="
                mt-10 grid
                grid-cols-1 gap-7
                md:grid-cols-2
                lg:grid-cols-3
                xl:gap-8
              "
            >
              <AnimatePresence mode="sync">
                {visibleExperiences.map(
                  (experience, index) => (
                    <ExperienceCard
                      key={experience.slug}
                      experience={experience}
                      index={index}
                    />
                  )
                )}
              </AnimatePresence>
            </motion.div>

            {/* ==================================
                COLLECTION PROGRESS
            ================================== */}

            <div
              className="
                mt-16 flex flex-col
                items-center text-center
                lg:mt-20
              "
            >
              <p
                aria-live="polite"
                className="
                  text-xs
                  text-charcoal/60
                "
              >
                Showing{" "}

                <span className="font-semibold text-forest">
                  {visibleExperiences.length}
                </span>

                {" "}of{" "}

                <span className="font-semibold text-forest">
                  {filteredExperiences.length}
                </span>

                {" "}experiences
              </p>

              {/* Progress Bar */}

              <div
                className="
                  mt-4 h-[2px]
                  w-44 overflow-hidden
                  bg-forest/10
                "
              >
                <motion.div
                  initial={false}
                  animate={{
                    width: `${
                      (
                        visibleExperiences.length /
                        filteredExperiences.length
                      ) * 100
                    }%`,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.5,
                  }}
                  className="
                    h-full
                    bg-[#947649]
                  "
                />
              </div>

              {/* Load More */}

              {remainingExperiences > 0 && (
                <button
                  type="button"
                  onClick={loadMore}
                  className="
                    group mt-8
                    inline-flex items-center
                    justify-center gap-5
                    border border-forest/40
                    px-8 py-5
                    text-[11px] font-semibold
                    uppercase tracking-[0.15em]
                    text-forest
                    transition-all duration-300
                    hover:border-forest
                    hover:bg-forest
                    hover:text-ivory
                  "
                >
                  Discover More Experiences

                  <ArrowDown
                    size={17}
                    strokeWidth={1.4}
                    className="
                      transition-transform
                      duration-300
                      group-hover:translate-y-1
                    "
                  />
                </button>
              )}

              {remainingExperiences === 0 && (
                <p
                  className="
                    mt-5 font-serif
                    text-lg italic
                    text-[#947649]
                  "
                >
                  The world is yours to discover.
                </p>
              )}
            </div>
          </>
        ) : (

          /* ==================================
              EMPTY RESULTS
          ================================== */

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
            className="
              mt-10 flex flex-col
              items-center
              border border-forest/15
              px-6 py-20
              text-center
              sm:py-28
            "
          >
            <div
              className="
                mb-7 flex h-20 w-20
                items-center justify-center
                rounded-full
                border border-forest/20
              "
            >
              <Compass
                size={40}
                strokeWidth={0.9}
                className="text-[#947649]"
              />
            </div>

            <h3
              className="
                font-serif
                text-4xl text-forest
                sm:text-5xl
              "
            >
              A different direction.
            </h3>

            <p
              className="
                mt-5 max-w-md
                text-sm leading-loose
                text-charcoal/65
              "
            >
              No experiences match your selected
              category and destination. Try another
              combination to discover more of our
              experience collection.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="
                mt-8 inline-flex
                items-center gap-3
                bg-forest px-7 py-4
                text-[10px] font-semibold
                uppercase tracking-widest
                text-ivory
                transition-colors
                hover:bg-dark
              "
            >
              <RotateCcw
                size={15}
                strokeWidth={1.5}
              />

              Reset Filters
            </button>
          </motion.div>
        )}

      </Container>
    </section>
  );
}