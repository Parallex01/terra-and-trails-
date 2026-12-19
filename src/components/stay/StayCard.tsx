"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
  BedDouble,
  MapPin,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import type {
  StayCollectionItem,
} from "../../data/stay-collection";

import {
  createStayPlannerUrl,
} from "../../lib/stay-selection";

// ========================================
// COMPONENT PROPS
// ========================================

interface StayCardProps {
  stay: StayCollectionItem;
  index?: number;
}

// ========================================
// STAY CARD
// ========================================

export default function StayCard({
  stay,
  index = 0,
}: StayCardProps) {

  const reduceMotion = useReducedMotion();

  const plannerUrl =
    createStayPlannerUrl(stay.id);

  const journeyUrl =
    `/journeys/${stay.journeySlug}/` +
    "#journey-accommodation";

  return (

    <motion.article
      layout={!reduceMotion}
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 20,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: reduceMotion ? 0 : 10,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.35,
        delay: reduceMotion
          ? 0
          : Math.min(index * 0.04, 0.2),
      }}
      className="group flex h-full flex-col border border-forest/15 bg-white/25"
    >

      {/* ==================================
          ACCOMMODATION IMAGE
      ================================== */}

      <Link
        href={plannerUrl}
        aria-label={`Select ${stay.name}`}
        className="relative block aspect-[4/4.2] overflow-hidden bg-stone"
      >

        <Image
          src={stay.image}
          alt={`Illustrative ${stay.type.toLowerCase()} accommodation`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20" />

        {/* Accommodation Type */}

        <span className="absolute left-5 top-5 bg-ivory px-4 py-2 text-[9px] font-medium uppercase tracking-wider text-forest">

          {stay.type}

        </span>

        {/* Destination */}

        <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4">

          <div>

            <p className="mb-2 text-[9px] uppercase tracking-[0.2em] text-gold">

              {stay.region}

            </p>

            <p className="font-serif text-3xl text-ivory">

              {stay.destination}

            </p>

          </div>

          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ivory/50 text-ivory transition-colors group-hover:border-gold group-hover:bg-gold group-hover:text-dark">

            <ArrowUpRight
              size={22}
              strokeWidth={1.3}
            />

          </span>

        </div>

      </Link>

      {/* ==================================
          ACCOMMODATION INFORMATION
      ================================== */}

      <div className="flex flex-1 flex-col p-6 md:p-7">

        {/* Type */}

        <div className="mb-4 flex items-center gap-2">

          <BedDouble
            size={16}
            strokeWidth={1.3}
            className="text-[#8c7046]"
          />

          <p className="text-[10px] uppercase tracking-wider text-[#8c7046]">

            {stay.type}

          </p>

        </div>

        {/* Name */}

        <h3 className="font-serif text-3xl leading-tight text-forest md:text-4xl">

          {stay.name}

        </h3>

        {/* Location */}

        <div className="mt-3 flex items-center gap-2">

          <MapPin
            size={14}
            strokeWidth={1.4}
            className="shrink-0 text-[#8c7046]"
          />

          <p className="text-xs text-charcoal/60">

            {stay.location}

          </p>

        </div>

        {/* Description */}

        <p className="mb-7 mt-5 text-sm leading-relaxed text-charcoal/65">

          {stay.description}

        </p>

        {/* ==================================
            ASSOCIATED JOURNEY
        ================================== */}

        <div className="mt-auto border-t border-forest/10 pt-5">

          <p className="text-[9px] uppercase tracking-wider text-charcoal/45">

            Part of the Journey

          </p>

          <p className="mt-2 font-serif text-xl italic text-forest">

            {stay.journeyTitle}

          </p>

        </div>

        {/* ==================================
            SELECT ACCOMMODATION
        ================================== */}

        <Link
          href={plannerUrl}
          className="group/select mt-6 flex w-full items-center justify-between gap-4 bg-forest px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.15em] text-ivory transition-colors duration-300 hover:bg-[#24483d]"
        >

          Select This Stay

          <ArrowRight
            size={17}
            strokeWidth={1.4}
            className="text-gold transition-transform group-hover/select:translate-x-1"
          />

        </Link>

        {/* ==================================
            EXPLORE ASSOCIATED JOURNEY
        ================================== */}

        <Link
          href={journeyUrl}
          className="mt-5 inline-flex items-center justify-center gap-2 text-center text-[10px] uppercase tracking-wider text-[#8c7046] transition-colors hover:text-forest"
        >

          Explore Associated Journey

          <ArrowUpRight
            size={14}
            strokeWidth={1.4}
          />

        </Link>

      </div>

    </motion.article>

  );
}