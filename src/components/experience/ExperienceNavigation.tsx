"use client";

import {
  Compass,
  PawPrint,
  Mountain,
  Landmark,
  Flower2,
  Waves,
  Camera,
  Utensils,
  Gem,
  RotateCcw,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  experiences,
  experienceCategoryInfo,
  getExperienceCategoryCount,
} from "../../data/experiences";

import type {
  ExperienceFilterCategory,
} from "../../data/experiences";

import type {
  ExperienceCategory,
} from "../../types/experience";

import { cn } from "../../lib/utils";

// ========================================
// CATEGORY ICONS
// ========================================

const categoryIcons: Record<
  ExperienceCategory,
  LucideIcon
> = {
  "Wildlife & Safari": PawPrint,
  "Trekking & Adventure": Mountain,
  "Culture & Heritage": Landmark,
  "Wellness & Rejuvenation": Flower2,
  "Ocean & Islands": Waves,
  "Photography & Nature": Camera,
  "Culinary Experiences": Utensils,
  "Luxury & Private Experiences": Gem,
};

// ========================================
// COMPONENT PROPS
// ========================================

interface ExperienceNavigationProps {
  activeCategory: ExperienceFilterCategory;

  onCategoryChange: (
    category: ExperienceFilterCategory
  ) => void;

  onReset: () => void;

  resultCount: number;
}

// ========================================
// NAVIGATION DATA
// ========================================

interface NavigationCategory {
  id: string;
  name: ExperienceFilterCategory;
  label: string;
  icon: LucideIcon;
  count: number;
}

const navigationCategories: NavigationCategory[] = [
  {
    id: "all",
    name: "All Experiences",
    label: "All Experiences",
    icon: Compass,
    count: experiences.length,
  },

  ...experienceCategoryInfo.map((category) => ({
    id: category.id,

    name: category.name,

    label: category.shortName,

    icon: categoryIcons[category.name],

    count: getExperienceCategoryCount(
      category.name
    ),
  })),
];

// ========================================
// MAIN COMPONENT
// ========================================

export default function ExperienceNavigation({
  activeCategory,
  onCategoryChange,
  onReset,
  resultCount,
}: ExperienceNavigationProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full">

      {/* ==================================
          CATEGORY NAVIGATION
      ================================== */}

      <div
        role="group"
        aria-label="Filter experiences by category"
        className="
          grid grid-cols-3
          border-l border-t
          border-forest/15
          md:grid-cols-5
          xl:grid-cols-9
        "
      >
        {navigationCategories.map(
          (category) => {
            const Icon = category.icon;

            const isActive =
              activeCategory === category.name;

            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() =>
                  onCategoryChange(category.name)
                }
                className={cn(
                  `
                    group relative
                    flex min-h-[140px]
                    flex-col items-center
                    justify-center
                    gap-3 overflow-hidden
                    border-b border-r
                    border-forest/15
                    px-2 py-5
                    transition-colors
                    duration-500
                    sm:min-h-[155px]
                    xl:min-h-[170px]
                  `,

                  isActive
                    ? "bg-forest text-ivory"
                    : `
                      bg-ivory text-forest
                      hover:bg-[#e9e4da]
                    `
                )}
              >

                {/* ACTIVE BACKGROUND */}

                {isActive && (
                  <span
                    aria-hidden="true"
                    className="
                      pointer-events-none
                      absolute inset-0
                      bg-gradient-to-b
                      from-white/[0.03]
                      to-transparent
                    "
                  />
                )}

                {/* CATEGORY ICON */}

                <motion.span
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -3 }
                  }
                  transition={{
                    duration: 0.3,
                  }}
                  className={cn(
                    `
                      relative
                      flex h-12 w-12
                      items-center justify-center
                      rounded-full
                      border
                      transition-colors
                      duration-500
                    `,

                    isActive
                      ? `
                        border-gold/40
                        text-gold
                      `
                      : `
                        border-forest/15
                        text-forest
                        group-hover:border-gold
                        group-hover:text-[#947649]
                      `
                  )}
                >
                  <Icon
                    size={25}
                    strokeWidth={1.2}
                    aria-hidden="true"
                  />
                </motion.span>

                {/* CATEGORY NAME */}

                <span
                  className="
                    relative
                    min-h-[30px]
                    flex items-center
                    justify-center
                    text-center
                    text-[11px]
                    font-semibold
                    leading-relaxed
                    tracking-[0.02em]
                    sm:text-xs
                  "
                >
                  {category.label}
                </span>

                {/* EXPERIENCE COUNT */}

                <span
                  className={cn(
                    `
                      relative
                      text-[9px]
                      uppercase
                      tracking-[0.08em]
                    `,

                    isActive
                      ? "text-gold"
                      : "text-charcoal/60"
                  )}
                >
                  {String(category.count).padStart(
                    2,
                    "0"
                  )}{" "}
                  Experiences
                </span>

                {/* ACTIVE INDICATOR */}

                {isActive && (
                  <motion.span
                    initial={
                      reduceMotion
                        ? false
                        : { scaleX: 0 }
                    }
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: reduceMotion
                        ? 0
                        : 0.35,
                    }}
                    className="
                      absolute
                      inset-x-0 bottom-0
                      h-[3px] bg-gold
                    "
                  />
                )}
              </button>
            );
          }
        )}
      </div>

      {/* ==================================
          FILTER INFORMATION BAR
      ================================== */}

      <div
        className="
          flex flex-wrap
          items-center justify-between
          gap-5
          border-b border-forest/15
          py-6
        "
      >

        {/* RESULT COUNT */}

        <div
          aria-live="polite"
          aria-atomic="true"
          className="
            flex items-center
            gap-3
          "
        >
          <span
            className="
              h-1.5 w-1.5
              rounded-full
              bg-[#947649]
            "
          />

          <p
            className="
              text-xs
              text-charcoal/65
              sm:text-sm
            "
          >
            Showing{" "}

            <span className="font-semibold text-forest">
              {resultCount}
            </span>

            {" "}
            {resultCount === 1
              ? "experience"
              : "experiences"}

            {activeCategory !==
              "All Experiences" && (
              <>
                {" "}in{" "}

                <span className="font-medium text-forest">
                  {activeCategory}
                </span>
              </>
            )}
          </p>
        </div>

        {/* RESET FILTERS */}

        <button
          type="button"
          onClick={onReset}
          className="
            group inline-flex
            items-center gap-2
            text-[10px]
            font-medium
            uppercase
            tracking-[0.15em]
            text-forest/70
            transition-colors
            duration-300
            hover:text-[#947649]
          "
        >
          <RotateCcw
            size={14}
            strokeWidth={1.5}
            className="
              transition-transform
              duration-500
              group-hover:-rotate-90
            "
          />

          Reset Filters
        </button>
      </div>
    </div>
  );
}