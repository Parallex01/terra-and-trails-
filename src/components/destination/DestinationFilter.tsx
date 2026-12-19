"use client";

import { Search, X, SlidersHorizontal } from "lucide-react";

import { destinationRegions } from "../../data/destinations";

import { cn } from "../../lib/utils";

export type RegionFilter =
  (typeof destinationRegions)[number];

interface DestinationFilterProps {
  activeRegion: RegionFilter;
  search: string;
  onRegionChange: (region: RegionFilter) => void;
  onSearchChange: (value: string) => void;
}

export default function DestinationFilter({
  activeRegion,
  search,
  onRegionChange,
  onSearchChange,
}: DestinationFilterProps) {
  return (
    <div className="border-y border-forest/15 py-6">

      <div
        className="
          flex flex-col gap-6
          xl:flex-row
          xl:items-center
          xl:justify-between
        "
      >
        {/* Region Filters */}

        <div className="flex flex-col gap-4">

          {/* Filter Label */}

          <div className="flex items-center gap-2">
            <SlidersHorizontal
              size={15}
              strokeWidth={1.5}
              className="text-forest"
            />

            <span
              className="
                text-[10px]
                font-semibold uppercase
                tracking-[0.2em]
                text-forest/70
              "
            >
              Explore by Region
            </span>
          </div>

          {/* Filter Buttons */}

          <div className="flex flex-wrap items-center gap-2">

            {destinationRegions.map((region) => (
              <button
                key={region}
                type="button"
                aria-pressed={activeRegion === region}
                onClick={() => onRegionChange(region)}
                className={cn(
                  "relative cursor-pointer",
                  "whitespace-nowrap border",
                  "px-5 py-3 md:px-6",
                  "text-sm font-medium",
                  "transition-all duration-300",

                  activeRegion === region
                    ? "border-forest bg-forest text-ivory"
                    : "border-forest/20 bg-transparent text-forest hover:border-forest hover:bg-forest/5"
                )}
              >
                {region}
              </button>
            ))}

          </div>
        </div>

        {/* Destination Search */}

        <div className="w-full xl:max-w-[340px]">

          <label
            htmlFor="destination-search"
            className="
              mb-4 block text-[10px]
              font-semibold uppercase
              tracking-[0.2em]
              text-forest/70
            "
          >
            Find Your Destination
          </label>

          <div className="relative">

            {/* Search Icon */}

            <Search
              size={19}
              strokeWidth={1.5}
              className="
                pointer-events-none
                absolute left-4 top-1/2
                -translate-y-1/2
                text-forest/60
              "
            />

            {/* Search Input */}

            <input
              id="destination-search"
              type="search"
              value={search}
              onChange={(event) =>
                onSearchChange(event.target.value)
              }
              placeholder="Search destinations..."
              autoComplete="off"
              className="
                w-full border border-forest/25
                bg-transparent
                py-3.5 pl-12 pr-12
                text-sm text-forest
                outline-none
                transition-all duration-300
                placeholder:text-charcoal/45
                focus:border-forest
                focus:bg-white/30
                [&::-webkit-search-cancel-button]:hidden
              "
            />

            {/* Clear Search Button */}

            {search && (
              <button
                type="button"
                aria-label="Clear destination search"
                onClick={() => onSearchChange("")}
                className="
                  absolute right-4 top-1/2
                  -translate-y-1/2
                  cursor-pointer
                  text-forest/60
                  transition-colors
                  hover:text-forest
                "
              >
                <X
                  size={18}
                  strokeWidth={1.5}
                />
              </button>
            )}

          </div>
        </div>

      </div>
    </div>
  );
}