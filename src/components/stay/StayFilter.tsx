"use client";

import {
  ChevronDown,
  RotateCcw,
  Search,
} from "lucide-react";

import {
  stayDestinations,
  stayTypes,
} from "../../data/stay-collection";

interface StayFilterProps {

  activeDestination: string;

  activeType: string;

  searchQuery: string;

  resultCount: number;

  totalCount: number;

  onDestinationChange: (
    destination: string
  ) => void;

  onTypeChange: (
    type: string
  ) => void;

  onSearchChange: (
    query: string
  ) => void;

  onReset: () => void;
}

export default function StayFilter({
  activeDestination,
  activeType,
  searchQuery,
  resultCount,
  totalCount,
  onDestinationChange,
  onTypeChange,
  onSearchChange,
  onReset,
}: StayFilterProps) {

  return (

    <div className="mb-10">

      {/* ==================================
          DESTINATION FILTER
      ================================== */}

      <div className="flex flex-wrap gap-2">

        {stayDestinations.map(
          (destination) => {

            const isActive =
              activeDestination === destination;

            return (

              <button
                key={destination}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  onDestinationChange(destination)
                }
                className={`border px-5 py-3 text-[10px] uppercase tracking-wider transition-colors duration-300 ${
                  isActive
                    ? "border-forest bg-forest text-ivory"
                    : "border-forest/20 text-forest hover:border-forest"
                }`}
              >

                {destination}

              </button>

            );

          }
        )}

      </div>

      {/* ==================================
          SEARCH AND TYPE FILTER
      ================================== */}

      <div className="mt-6 grid gap-4 border-y border-forest/15 py-5 md:grid-cols-[1fr_1fr_auto]">

        {/* Search */}

        <div className="relative">

          <Search
            size={17}
            strokeWidth={1.4}
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-forest/60"
          />

          <input
            type="search"
            aria-label="Search accommodations"
            value={searchQuery}
            onChange={(event) =>
              onSearchChange(event.target.value)
            }
            placeholder="Search extraordinary stays..."
            className="w-full border border-forest/20 bg-transparent py-4 pl-12 pr-4 text-sm text-forest outline-none placeholder:text-forest/40 focus:border-forest"
          />

        </div>

        {/* Accommodation Type */}

        <div className="relative">

          <select
            aria-label="Accommodation type"
            value={activeType}
            onChange={(event) =>
              onTypeChange(event.target.value)
            }
            className="w-full appearance-none border border-forest/20 bg-ivory px-4 py-4 pr-12 text-sm text-forest outline-none focus:border-forest"
          >

            {stayTypes.map((type) => (

              <option
                key={type}
                value={type}
              >

                {type}

              </option>

            ))}

          </select>

          <ChevronDown
            size={17}
            strokeWidth={1.4}
            className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-forest"
          />

        </div>

        {/* Reset */}

        <button
          type="button"
          onClick={onReset}
          className="flex items-center justify-center gap-3 border border-forest/20 px-6 py-4 text-[10px] uppercase tracking-wider text-forest transition-colors hover:bg-forest hover:text-ivory"
        >

          <RotateCcw
            size={15}
            strokeWidth={1.4}
          />

          Reset Filters

        </button>

      </div>

      {/* ==================================
          RESULT COUNT
      ================================== */}

      <div className="mt-5 flex flex-wrap items-center justify-between gap-4">

        <p
          aria-live="polite"
          className="text-xs text-charcoal/60"
        >

          Showing

          <span className="mx-1 font-semibold text-forest">

            {resultCount}

          </span>

          of {totalCount} extraordinary stays

        </p>

        <p className="text-[9px] uppercase tracking-widest text-[#8c7046]">

          The Terra & Trails Collection

        </p>

      </div>

    </div>

  );
}