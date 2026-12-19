"use client";

import { useState } from "react";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BedDouble,
  MapPin,
  Compass,
  Check,
  Sparkles,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
    createStayId,
    createStayPlannerUrl,
  } from "../../lib/stay-selection";

import Container from "../ui/Container";

import type { Tour } from "../../types/tour";

// ========================================
// COMPONENT PROPS
// ========================================

interface JourneyAccommodationProps {
  tour: Tour;
}

// ========================================
// ACCOMMODATION COMPONENT
// ========================================

export default function JourneyAccommodation({
  tour,
}: JourneyAccommodationProps) {
  const reduceMotion = useReducedMotion();

  const accommodations = tour.accommodation;

  const [activeIndex, setActiveIndex] =
    useState(0);

  const [direction, setDirection] =
    useState(1);

  // ======================================
  // ACCOMMODATION NAVIGATION
  // ======================================

  function nextAccommodation() {
    if (accommodations.length <= 1) {
      return;
    }

    setDirection(1);

    setActiveIndex(
      (previous) =>
        (previous + 1) % accommodations.length
    );
  }

  function previousAccommodation() {
    if (accommodations.length <= 1) {
      return;
    }

    setDirection(-1);

    setActiveIndex(
      (previous) =>
        (
          previous -
          1 +
          accommodations.length
        ) % accommodations.length
    );
  }

  function selectAccommodation(
    index: number
  ) {
    if (index === activeIndex) {
      return;
    }

    setDirection(
      index > activeIndex ? 1 : -1
    );

    setActiveIndex(index);
  }

  // ======================================
  // EMPTY DATA PROTECTION
  // ======================================

  if (!accommodations.length) {
    return null;
  }

  const activeAccommodation =
    accommodations[activeIndex] ??
    accommodations[0];
    const selectedStayId = createStayId(
        tour.slug,
        activeIndex
      );
      
      const selectedStayUrl =
        createStayPlannerUrl(selectedStayId);

  return (
    <section
      id="journey-accommodation"
      className="relative isolate overflow-hidden bg-forest text-ivory"
    >

      {/* ==================================
          DECORATIVE BACKGROUND
      ================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-64 -top-64 -z-10 h-[650px] w-[650px] rounded-full border border-gold/10"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-48 -top-48 -z-10 h-[520px] w-[520px] rounded-full border border-gold/10"
      />

      <Container className="section-padding">

        {/* ==================================
            SECTION HEADER
        ================================== */}

        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <div>

            <div className="mb-6 flex items-center gap-4">

              <span className="h-px w-10 bg-gold/60" />

              <p className="text-[10px] uppercase tracking-[0.25em] text-gold md:text-xs">

                04 — Exceptional Places to Stay

              </p>

            </div>

            <h2 className="font-serif text-[clamp(3.5rem,7vw,7.5rem)] leading-[0.9] tracking-tight">

              Where the journey

              <span className="mt-2 block italic text-gold">

                becomes home.

              </span>

            </h2>

          </div>

          <p className="max-w-md font-serif text-xl italic leading-relaxed text-ivory/65 md:text-2xl">

            Places chosen not simply for
            where they are, but for how
            they make you feel.

          </p>

        </div>

        {/* ==================================
            FEATURED ACCOMMODATION
        ================================== */}

        <div className="grid border border-gold/20 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">

          {/* ==================================
              LEFT — FEATURED IMAGE
          ================================== */}

          <div className="relative min-h-[340px] overflow-hidden bg-dark sm:min-h-[450px] lg:min-h-[590px]">

            <AnimatePresence
              initial={false}
              mode="sync"
            >

              <motion.div
                key={activeIndex}
                initial={{
                  opacity: 0,
                  x: reduceMotion
                    ? 0
                    : direction * 25,
                  scale: reduceMotion
                    ? 1
                    : 1.035,
                }}
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  x: reduceMotion
                    ? 0
                    : direction * -25,
                }}
                transition={{
                  duration: reduceMotion
                    ? 0
                    : 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute inset-0"
              >

                <Image
                  src={activeAccommodation.image}
                  alt={`Illustrative ${activeAccommodation.type.toLowerCase()} accommodation`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 65vw"
                  className="object-cover"
                />

              </motion.div>

            </AnimatePresence>

            {/* Image Overlays */}

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

            {/* Image Top Label */}

            <div className="absolute left-5 top-5 border border-ivory/25 bg-dark/30 px-4 py-3 backdrop-blur-md md:left-8 md:top-8">

              <div className="flex items-center gap-3">

                <Compass
                  size={16}
                  strokeWidth={1.2}
                  className="text-gold"
                />

                <p className="text-[9px] uppercase tracking-[0.18em] text-ivory">

                  The Stay Collection

                </p>

              </div>

            </div>

            {/* Image Counter */}

            <div className="absolute right-5 top-5 flex items-baseline gap-2 text-ivory md:right-8 md:top-8">

              <span className="font-serif text-4xl">

                {String(
                  activeIndex + 1
                ).padStart(2, "0")}

              </span>

              <span className="text-sm text-ivory/50">

                /

              </span>

              <span className="font-serif text-xl text-ivory/60">

                {String(
                  accommodations.length
                ).padStart(2, "0")}

              </span>

            </div>

            {/* Image Bottom Location */}

            <div className="absolute bottom-6 left-6 right-6 md:bottom-9 md:left-9 md:right-9">

              <div className="mb-3 flex items-center gap-2">

                <MapPin
                  size={15}
                  strokeWidth={1.4}
                  className="text-gold"
                />

                <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/80">

                  {activeAccommodation.location}

                </p>

              </div>

              <p className="font-serif text-3xl italic text-ivory md:text-5xl">

                A place to belong.

              </p>

              <p className="mt-3 text-[9px] uppercase tracking-wider text-ivory/50">

                Representative accommodation imagery

              </p>

            </div>

          </div>

          {/* ==================================
              RIGHT — ACCOMMODATION DETAILS
          ================================== */}

          <div className="flex min-w-0 flex-col justify-between bg-[#10251f] p-7 md:p-10 xl:p-14">

            <div>

              {/* Accommodation Icon */}

              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-gold/30">

                <BedDouble
                  size={29}
                  strokeWidth={1}
                  className="text-gold"
                />

              </div>

              {/* Animated Accommodation Details */}

              <div aria-live="polite">

                <AnimatePresence
                  initial={false}
                  mode="wait"
                >

                  <motion.div
                    key={activeIndex}
                    initial={{
                      opacity: 0,
                      y: reduceMotion ? 0 : 12,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,
                      y: reduceMotion ? 0 : -8,
                    }}
                    transition={{
                      duration: reduceMotion
                        ? 0
                        : 0.25,
                    }}
                  >

                    {/* Property Type */}

                    <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-gold">

                      {activeAccommodation.type}

                    </p>

                    {/* Property Name */}

                    <h3 className="font-serif text-[clamp(2.8rem,4.5vw,5rem)] leading-[0.95]">

                      {activeAccommodation.name}

                    </h3>

                    {/* Location */}

                    <div className="mt-5 flex items-center gap-3">

                      <MapPin
                        size={16}
                        strokeWidth={1.3}
                        className="shrink-0 text-gold/70"
                      />

                      <p className="text-[11px] uppercase tracking-wider text-ivory/50">

                        {activeAccommodation.location}

                      </p>

                    </div>

                    {/* Description */}

                    <p className="mt-7 font-serif text-xl italic leading-relaxed text-ivory/70 md:text-2xl">

                      {activeAccommodation.description}

                    </p>

                  </motion.div>

                </AnimatePresence>

              </div>

              {/* ==================================
                  ACCOMMODATION PHILOSOPHY
              ================================== */}

              <div className="mt-8 space-y-4 border-t border-gold/15 pt-7">

                {[
                  "Selected for character and comfort",
                  "Inspired by the destination",
                  "Adaptable to your travel preferences",
                ].map((feature) => (

                  <div
                    key={feature}
                    className="flex items-start gap-3"
                  >

                    <Check
                      size={15}
                      strokeWidth={1.5}
                      className="mt-0.5 shrink-0 text-gold"
                    />

                    <p className="text-xs leading-relaxed text-ivory/60">

                      {feature}

                    </p>

                  </div>

                ))}

              </div>

            </div>

            {/* ==================================
                NAVIGATION CONTROLS
            ================================== */}

            <div className="mt-10 flex flex-wrap items-center justify-between gap-5 border-t border-gold/15 pt-7">

              <div>

                <p className="text-[9px] uppercase tracking-[0.18em] text-ivory/40">

                  Explore Your Stays

                </p>

                <p className="mt-2 font-serif text-xl italic text-gold">

                  Rest. Reconnect. Discover.

                </p>

              </div>

              <div className="flex items-center gap-3">

                {/* Previous */}

                <button
                  type="button"
                  aria-label="Previous accommodation"
                  onClick={previousAccommodation}
                  disabled={
                    accommodations.length <= 1
                  }
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-dark disabled:cursor-not-allowed disabled:opacity-30"
                >

                  <ArrowLeft
                    size={19}
                    strokeWidth={1.3}
                  />

                </button>

                {/* Next */}

                <button
                  type="button"
                  aria-label="Next accommodation"
                  onClick={nextAccommodation}
                  disabled={
                    accommodations.length <= 1
                  }
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors duration-300 hover:border-gold hover:bg-gold hover:text-dark disabled:cursor-not-allowed disabled:opacity-30"
                >

                  <ArrowRight
                    size={19}
                    strokeWidth={1.3}
                  />

                </button>

              </div>

            </div>

          </div>

        </div>

        {/* ==================================
            ACCOMMODATION THUMBNAILS
        ================================== */}

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">

          {accommodations.map(
            (accommodation, index) => {

              const isActive =
                index === activeIndex;

              return (

                <button
                  key={`${accommodation.name}-${index}`}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() =>
                    selectAccommodation(index)
                  }
                  className={`group relative overflow-hidden border text-left transition-colors duration-300 ${
                    isActive
                      ? "border-gold/60 bg-[#10251f]"
                      : "border-gold/15 hover:border-gold/40"
                  }`}
                >

                  {/* Thumbnail Image */}

                  <div className="relative aspect-[16/10] overflow-hidden">

                    <Image
                      src={accommodation.image}
                      alt={`Illustrative ${accommodation.type.toLowerCase()}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className={`object-cover transition-all duration-700 ${
                        isActive
                          ? "scale-105 brightness-100"
                          : "brightness-75 group-hover:scale-105 group-hover:brightness-100"
                      }`}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Thumbnail Number */}

                    <span className="absolute left-4 top-4 font-serif text-3xl text-ivory">

                      {String(
                        index + 1
                      ).padStart(2, "0")}

                    </span>

                    {/* Active Indicator */}

                    {isActive && (

                      <span className="absolute bottom-4 right-4 flex items-center gap-2 bg-gold px-3 py-2 text-[9px] font-semibold uppercase tracking-wider text-dark">

                        <Check
                          size={12}
                          strokeWidth={2}
                        />

                        Selected

                      </span>

                    )}

                  </div>

                  {/* Active Progress Line */}

                  <div
                    className={`h-[2px] transition-colors duration-300 ${
                      isActive
                        ? "bg-gold"
                        : "bg-gold/10"
                    }`}
                  />

                  {/* Thumbnail Information */}

                  <div className="flex items-start justify-between gap-4 p-5 md:p-6">

                    <div className="min-w-0">

                      <p className="mb-2 text-[9px] uppercase tracking-[0.15em] text-gold/70">

                        {accommodation.type}

                      </p>

                      <span className="block font-serif text-2xl leading-tight text-ivory">

                        {accommodation.name}

                      </span>

                      <span className="mt-3 flex items-center gap-2">

                        <MapPin
                          size={12}
                          strokeWidth={1.3}
                          className="shrink-0 text-gold/60"
                        />

                        <span className="text-[10px] leading-relaxed text-ivory/45">

                          {accommodation.location}

                        </span>

                      </span>

                    </div>

                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                        isActive
                          ? "border-gold bg-gold text-dark"
                          : "border-gold/25 text-gold group-hover:border-gold"
                      }`}
                    >

                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.4}
                      />

                    </span>

                  </div>

                </button>

              );

            }
          )}

        </div>

        {/* ==================================
            PERSONALISED ACCOMMODATION CTA
        ================================== */}

        <div className="mt-12 flex flex-col justify-between gap-8 border border-gold/20 bg-[#10251f] p-7 md:p-9 lg:flex-row lg:items-center">

          <div className="flex items-start gap-5">

            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-full border border-gold/25 sm:flex">

              <Sparkles
                size={25}
                strokeWidth={1}
                className="text-gold"
              />

            </div>

            <div>

              <p className="text-[9px] uppercase tracking-[0.2em] text-gold">

                Entirely Personal

              </p>

              <h3 className="mt-3 font-serif text-3xl md:text-4xl">

                Your stay, your way.

              </h3>

              <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/55">

                From intimate wilderness retreats
                to exceptional luxury experiences,
                your accommodation can be tailored
                to reflect the way you love to travel.

              </p>

            </div>

          </div>

          <Link
            href={selectedStayUrl}
            className="group inline-flex shrink-0 items-center justify-center gap-5 self-start border border-gold px-6 py-4 text-[10px] uppercase tracking-[0.15em] text-gold transition-colors duration-300 hover:bg-gold hover:text-dark lg:self-auto"
          >

            Personalise Your Stay

            <ArrowUpRight
              size={17}
              strokeWidth={1.4}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />

          </Link>

        </div>
        {/* ==================================
    EXPLORE COMPLETE STAY COLLECTION
================================== */}

<div className="mt-10 flex justify-center">

<Link
  href="/stays/"
  className="group inline-flex items-center gap-5 border-b border-gold/50 pb-3 text-[10px] uppercase tracking-[0.18em] text-gold transition-colors hover:text-ivory"
>

  Explore All Luxury Stays

  <ArrowUpRight
    size={17}
    strokeWidth={1.4}
    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
  />

</Link>

</div>

        {/* ==================================
            ACCOMMODATION DISCLAIMER
        ================================== */}

        <div className="mt-7 flex flex-col justify-between gap-5 border-t border-gold/10 pt-6 md:flex-row md:items-center">

          <p className="max-w-2xl text-[11px] leading-relaxed text-ivory/40">

            Accommodation categories and photographs
            are illustrative. Specific properties,
            room categories, facilities and availability
            will be confirmed during the personalised
            travel planning process.

          </p>

          <p className="shrink-0 text-[9px] uppercase tracking-[0.15em] text-gold/60">

            Terra & Trails — Stay Collection

          </p>

        </div>

      </Container>

    </section>
  );
}