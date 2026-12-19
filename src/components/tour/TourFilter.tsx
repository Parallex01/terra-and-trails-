"use client";

import {
  ChevronDown,
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";

import {
  journeyCategories,
  journeyDurations,
} from "../../data/tours";

import type {
  JourneyFilterCategory,
  JourneyDurationFilter,
} from "../../data/tours";

interface TourFilterProps {
  activeCategory: JourneyFilterCategory;

  activeDuration: JourneyDurationFilter;

  onCategoryChange: (
    category: JourneyFilterCategory
  ) => void;

  onDurationChange: (
    duration: JourneyDurationFilter
  ) => void;

  onReset: () => void;

  resultCount: number;
}

// ========================================
// TOUR FILTER
// ========================================

export default function TourFilter({
  activeCategory,
  activeDuration,
  onCategoryChange,
  onDurationChange,
  onReset,
  resultCount,
}: TourFilterProps) {

  const hasFilters =
    activeCategory !== "All Journeys" ||
    activeDuration !== "all";

  return (
    <div className="mt-12 border-y border-forest/15">

      {/* ==================================
          CATEGORY FILTERS
      ================================== */}

      <div className="flex flex-col justify-between gap-6 py-6 xl:flex-row xl:items-center">

        <div className="flex flex-wrap items-center gap-2">

          {journeyCategories.map((category) => {

            const isActive =
              activeCategory === category;

            return (

              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  onCategoryChange(category)
                }
                className={`cursor-pointer border px-5 py-3 text-[11px] font-medium tracking-wide transition-all duration-300 ${
                  isActive
                    ? "border-forest bg-forest text-ivory"
                    : "border-forest/15 bg-transparent text-forest/70 hover:border-forest hover:text-forest"
                }`}
              >

                {category}

              </button>

            );

          })}

        </div>

        {/* ==================================
            DURATION FILTER
        ================================== */}

        <div className="flex flex-wrap items-center gap-4">

          <div className="relative">

            <SlidersHorizontal
              size={15}
              strokeWidth={1.4}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-forest/70"
            />

            <select
              aria-label="Filter by journey duration"
              value={activeDuration}
              onChange={(event) =>
                onDurationChange(
                  event.target
                    .value as JourneyDurationFilter
                )
              }
              className="min-w-[185px] cursor-pointer appearance-none border border-forest/20 bg-transparent py-3 pl-11 pr-10 text-xs text-forest outline-none transition-colors focus:border-forest"
            >

              {journeyDurations.map((duration) => (

                <option
                  key={duration.value}
                  value={duration.value}
                  className="bg-ivory text-forest"
                >

                  {duration.label}

                </option>

              ))}

            </select>

            <ChevronDown
              size={15}
              strokeWidth={1.4}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-forest"
            />

          </div>

          {/* Reset Button */}

          {hasFilters && (

            <button
              type="button"
              onClick={onReset}
              className="flex cursor-pointer items-center gap-2 text-xs text-forest/60 transition-colors hover:text-forest"
            >

              <RotateCcw
                size={14}
                strokeWidth={1.5}
              />

              Reset

            </button>

          )}

        </div>

      </div>

      {/* ==================================
          RESULTS COUNTER
      ================================== */}

      <div className="flex items-center justify-between gap-4 border-t border-forest/10 py-4">

        <p
          aria-live="polite"
          className="text-[10px] uppercase tracking-[0.18em] text-forest/60"
        >

          <span className="mr-2 font-mono text-forest">

            {String(resultCount).padStart(2, "0")}

          </span>

          {resultCount === 1
            ? "Extraordinary Journey"
            : "Extraordinary Journeys"}

        </p>

        <p className="hidden font-serif text-sm italic text-forest/50 sm:block">

          Travel beyond the ordinary.

        </p>

      </div>

    </div>
  );
}