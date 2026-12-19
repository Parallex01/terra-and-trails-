"use client";

import Image from "next/image";
import Link from "next/link";

import {
  BedDouble,
  MapPin,
  Check,
  X,
  ArrowUpRight,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import type {
  StayCollectionItem,
} from "../../data/stay-collection";

// ========================================
// COMPONENT PROPS
// ========================================

interface SelectedAccommodationProps {
  stay: StayCollectionItem;
  onRemove: () => void;
}

// ========================================
// SELECTED ACCOMMODATION
// ========================================

export default function SelectedAccommodation({
  stay,
  onRemove,
}: SelectedAccommodationProps) {

  const reduceMotion = useReducedMotion();

  return (

    <motion.div
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.35,
      }}
      className="mb-8 border border-gold/35 bg-forest/60"
    >

      {/* ==================================
          SELECTED STAY HEADER
      ================================== */}

      <div className="flex items-center justify-between gap-4 border-b border-gold/15 px-4 py-4 md:px-5">

        <div className="flex items-center gap-3">

          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold text-dark">

            <Check
              size={15}
              strokeWidth={2}
            />

          </span>

          <p className="text-[9px] uppercase tracking-[0.15em] text-gold md:text-[10px]">

            Your Selected Accommodation

          </p>

        </div>

        <button
          type="button"
          onClick={onRemove}
          aria-label="Remove selected accommodation"
          title="Remove accommodation"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-gold/20 text-ivory/50 transition-colors hover:border-gold hover:text-gold"
        >

          <X
            size={15}
            strokeWidth={1.4}
          />

        </button>

      </div>

      {/* ==================================
          ACCOMMODATION DETAILS
      ================================== */}

      <div className="grid gap-5 p-4 sm:grid-cols-[125px_minmax(0,1fr)] md:p-5">

        {/* Image */}

        <div className="relative min-h-[150px] overflow-hidden bg-dark sm:min-h-[130px]">

          <Image
            src={stay.image}
            alt={`Illustrative ${stay.type.toLowerCase()} accommodation`}
            fill
            sizes="(max-width: 640px) 100vw, 125px"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/10" />

        </div>

        {/* Information */}

        <div className="min-w-0">

          <div className="mb-2 flex items-center gap-2">

            <BedDouble
              size={14}
              strokeWidth={1.3}
              className="shrink-0 text-gold"
            />

            <p className="text-[9px] uppercase tracking-wider text-gold/80">

              {stay.type}

            </p>

          </div>

          <h3 className="font-serif text-2xl leading-tight text-ivory md:text-3xl">

            {stay.name}

          </h3>

          <div className="mt-3 flex items-start gap-2">

            <MapPin
              size={13}
              strokeWidth={1.4}
              className="mt-0.5 shrink-0 text-gold/70"
            />

            <p className="text-xs leading-relaxed text-ivory/55">

              {stay.location}

            </p>

          </div>

          <p className="mt-3 text-[10px] leading-relaxed text-ivory/45">

            Associated journey:

            <span className="ml-1 text-ivory/75">

              {stay.journeyTitle}

            </span>

          </p>

        </div>

      </div>

      {/* ==================================
          CHANGE ACCOMMODATION
      ================================== */}

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-gold/15 px-4 py-4 md:px-5">

        <p className="text-[10px] text-ivory/45">

          Subject to availability

        </p>

        <Link
          href="/stays/#stay-collection"
          className="inline-flex items-center gap-2 text-[9px] uppercase tracking-wider text-gold transition-colors hover:text-ivory"
        >

          Change Accommodation

          <ArrowUpRight
            size={13}
            strokeWidth={1.4}
          />

        </Link>

      </div>

    </motion.div>

  );
}