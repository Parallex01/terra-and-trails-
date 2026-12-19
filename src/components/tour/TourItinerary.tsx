"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  Plus,
  Minus,
  MapPin,
  BedDouble,
  CalendarDays,
  Check,
  Compass,
  ArrowUpRight,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import Container from "../ui/Container";
import type { Tour } from "../../types/tour";

interface TourItineraryProps {
  tour: Tour;
}

export default function TourItinerary({
  tour,
}: TourItineraryProps) {
  const reduceMotion = useReducedMotion();

  const [expandedDays, setExpandedDays] =
    useState<number[]>([1]);

  const itinerary = tour.itinerary;

  const allExpanded =
    itinerary.length > 0 &&
    itinerary.every((item) =>
      expandedDays.includes(item.day)
    );

  function toggleDay(day: number) {
    setExpandedDays((previous) =>
      previous.includes(day)
        ? previous.filter((item) => item !== day)
        : [...previous, day]
    );
  }

  function toggleAll() {
    setExpandedDays(
      allExpanded
        ? []
        : itinerary.map((item) => item.day)
    );
  }

  if (!itinerary.length) {
    return null;
  }

  return (
    <section
      id="journey-itinerary"
      className="relative isolate bg-forest text-ivory"
    >
      <Container className="section-padding">

        {/* SECTION HEADER */}

        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <div>
            <div className="mb-6 flex items-center gap-4">

              <span className="h-px w-10 bg-gold/60" />

              <p className="text-[10px] uppercase tracking-[0.25em] text-gold md:text-xs">
                02 — The Expedition Itinerary
              </p>

            </div>

            <h2 className="font-serif text-[clamp(3.5rem,7vw,7.5rem)] leading-[0.9] tracking-tight">
              Your journey

              <span className="mt-2 block italic text-gold">
                unfolds.
              </span>
            </h2>
          </div>

          <p className="max-w-md font-serif text-xl italic leading-relaxed text-ivory/65 md:text-2xl">
            Every day brings a new perspective.
            Discover the places, encounters and
            experiences that shape your journey.
          </p>

        </div>

        {/* MAIN LAYOUT */}

        <div className="grid items-start gap-12 lg:grid-cols-[320px_minmax(0,1fr)] xl:gap-16">

          {/* LEFT — STICKY JOURNEY SUMMARY */}

          <aside className="lg:sticky lg:top-28">

            <div className="border border-gold/25 bg-[#10251f]">

              {/* Journey Image */}

              <div className="relative aspect-[4/3] overflow-hidden">

                <Image
                  src={tour.image}
                  alt={tour.destination}
                  fill
                  sizes="(max-width: 1024px) 100vw, 320px"
                  className="object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6">

                  <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
                    The Expedition
                  </p>

                  <h3 className="mt-2 font-serif text-4xl italic">
                    {tour.destination}
                  </h3>

                </div>
              </div>

              {/* Journey Information */}

              <div className="p-7">

                <h3 className="font-serif text-3xl leading-none">
                  {tour.title}
                </h3>

                <div className="mt-7 space-y-5">

                  <div className="flex items-center gap-4 border-b border-ivory/10 pb-5">

                    <CalendarDays
                      size={22}
                      strokeWidth={1.2}
                      className="shrink-0 text-gold"
                    />

                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-ivory/40">
                        Duration
                      </p>

                      <p className="mt-1 text-sm">
                        {tour.duration} Days / {tour.nights} Nights
                      </p>
                    </div>

                  </div>

                  <div className="flex items-center gap-4 border-b border-ivory/10 pb-5">

                    <Compass
                      size={22}
                      strokeWidth={1.2}
                      className="shrink-0 text-gold"
                    />

                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-ivory/40">
                        Travel Style
                      </p>

                      <p className="mt-1 text-sm">
                        {tour.category}
                      </p>
                    </div>

                  </div>

                  <div className="flex items-center gap-4">

                    <MapPin
                      size={22}
                      strokeWidth={1.2}
                      className="shrink-0 text-gold"
                    />

                    <div>
                      <p className="text-[10px] uppercase tracking-wider text-ivory/40">
                        Destination
                      </p>

                      <p className="mt-1 text-sm">
                        {tour.country}
                      </p>
                    </div>

                  </div>

                </div>

                <Link
                  href="/journeys/#bespoke-journeys"
                  className="group mt-8 flex items-center justify-between gap-3 border border-gold bg-gold px-5 py-4 text-[10px] font-semibold uppercase tracking-wider text-dark transition-colors hover:bg-transparent hover:text-gold"
                >
                  Tailor This Journey

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.5}
                    className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </Link>

                <p className="mt-4 text-center text-[10px] leading-relaxed text-ivory/40">
                  Every itinerary can be personalised.
                </p>

              </div>
            </div>
          </aside>

          {/* RIGHT — INTERACTIVE ITINERARY */}

          <div className="min-w-0">

            {/* Timeline Controls */}

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-ivory/15 pb-5">

              <div className="flex items-center gap-3">

                <span className="h-2 w-2 rounded-full bg-gold" />

                <p className="text-[10px] uppercase tracking-[0.18em] text-ivory/60">
                  {String(itinerary.length).padStart(2, "0")} Days of Discovery
                </p>

              </div>

              <button
                type="button"
                onClick={toggleAll}
                className="flex cursor-pointer items-center gap-3 text-[10px] uppercase tracking-[0.15em] text-gold transition-colors hover:text-ivory"
              >
                {allExpanded
                  ? "Collapse All"
                  : "Expand All"}

                {allExpanded ? (
                  <Minus size={16} />
                ) : (
                  <Plus size={16} />
                )}
              </button>

            </div>

            {/* DAILY ITINERARY CARDS */}

            <div className="space-y-4">

              {itinerary.map((item) => {
                const isExpanded =
                  expandedDays.includes(item.day);

                const panelId =
                  `itinerary-${tour.slug}-${item.day}`;

                return (
                  <article
                    key={item.day}
                    className={`overflow-hidden border transition-colors duration-300 ${
                      isExpanded
                        ? "border-gold/50 bg-[#10251f]"
                        : "border-ivory/15 hover:border-gold/40"
                    }`}
                  >

                    {/* Day Header */}

                    <h3>
                      <button
                        type="button"
                        id={`${panelId}-button`}
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={() =>
                          toggleDay(item.day)
                        }
                        className="flex w-full cursor-pointer items-center gap-4 p-5 text-left sm:gap-6 sm:p-7"
                      >

                        {/* Day Number */}

                        <span className="block w-12 shrink-0 border-r border-gold/20 pr-3 sm:w-16 sm:pr-5">

                          <span className="block text-[9px] uppercase tracking-[0.2em] text-gold/70">
                            Day
                          </span>

                          <span className="mt-1 block font-serif text-4xl leading-none text-gold sm:text-5xl">
                            {String(item.day).padStart(2, "0")}
                          </span>

                        </span>

                        {/* Day Title */}

                        <span className="block min-w-0 flex-1">

                          <span className="block font-serif text-2xl leading-tight text-ivory sm:text-3xl">
                            {item.title}
                          </span>

                          <span className="mt-2 flex items-center gap-2">

                            <MapPin
                              size={13}
                              strokeWidth={1.4}
                              className="shrink-0 text-gold/70"
                            />

                            <span className="text-[10px] uppercase tracking-wider text-ivory/50">
                              {item.location}
                            </span>

                          </span>

                        </span>

                        {/* Expand Button */}

                        <span
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border transition-colors sm:h-12 sm:w-12 ${
                            isExpanded
                              ? "border-gold bg-gold text-dark"
                              : "border-gold/30 text-gold"
                          }`}
                        >

                          {isExpanded ? (
                            <Minus
                              size={19}
                              strokeWidth={1.4}
                            />
                          ) : (
                            <Plus
                              size={19}
                              strokeWidth={1.4}
                            />
                          )}

                        </span>

                      </button>
                    </h3>

                    {/* EXPANDABLE CONTENT */}

                    <div
                      id={panelId}
                      aria-labelledby={`${panelId}-button`}
                    >

                      <AnimatePresence initial={false}>

                        {isExpanded && (

                          <motion.div
                            initial={{
                              height: 0,
                              opacity: 0,
                            }}
                            animate={{
                              height: "auto",
                              opacity: 1,
                            }}
                            exit={{
                              height: 0,
                              opacity: 0,
                            }}
                            transition={{
                              duration: reduceMotion
                                ? 0
                                : 0.4,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="overflow-hidden"
                          >

                            <div className="border-t border-gold/15 p-5 sm:p-7">

                              {/* Daily Photograph */}

                              {item.image && (

                                <div className="mb-7">

                                  <div className="relative aspect-video overflow-hidden">

                                    <Image
                                      src={item.image}
                                      alt={`${tour.destination} travel scenery`}
                                      fill
                                      sizes="(max-width: 1024px) 100vw, 800px"
                                      className="object-cover"
                                    />

                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                                  </div>

                                  <p className="mt-2 text-[9px] uppercase tracking-wider text-ivory/35">
                                    Destination imagery — illustrative
                                  </p>

                                </div>

                              )}

                              {/* Description */}

                              <p className="font-serif text-xl italic leading-relaxed text-ivory/75 sm:text-2xl">
                                {item.description}
                              </p>

                              {/* Daily Activities */}

                              <div className="mt-8">

                                <p className="mb-5 text-[10px] uppercase tracking-[0.2em] text-gold">
                                  Experiences of the Day
                                </p>

                                <div className="grid gap-4 sm:grid-cols-2">

                                  {item.activities.map(
                                    (activity) => (

                                      <div
                                        key={activity}
                                        className="flex items-start gap-3"
                                      >

                                        <Check
                                          size={16}
                                          strokeWidth={1.5}
                                          className="mt-0.5 shrink-0 text-gold"
                                        />

                                        <span className="text-sm leading-relaxed text-ivory/65">
                                          {activity}
                                        </span>

                                      </div>

                                    )
                                  )}

                                </div>
                              </div>

                              {/* Accommodation */}

                              {item.accommodation && (

                                <div className="mt-8 flex items-center gap-4 border-t border-ivory/10 pt-6">

                                  <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-gold/25 text-gold">

                                    <BedDouble
                                      size={23}
                                      strokeWidth={1.2}
                                    />

                                  </div>

                                  <div>

                                    <p className="text-[9px] uppercase tracking-[0.15em] text-ivory/40">
                                      Suggested Overnight Stay
                                    </p>

                                    <p className="mt-1 font-serif text-xl text-ivory">
                                      {item.accommodation}
                                    </p>

                                  </div>

                                </div>

                              )}

                            </div>

                          </motion.div>

                        )}

                      </AnimatePresence>

                    </div>

                  </article>
                );
              })}

            </div>

            {/* TIMELINE END */}

            <div className="flex flex-col items-center py-12 text-center">

              <div className="h-12 w-px bg-gold/30" />

              <div className="flex h-14 w-14 items-center justify-center rounded-full border border-gold/30">

                <Compass
                  size={28}
                  strokeWidth={0.9}
                  className="text-gold"
                />

              </div>

              <p className="mt-5 font-serif text-2xl italic text-gold">
                Every ending is a new beginning.
              </p>

            </div>

            {/* DISCLAIMER */}

            <div className="border-l border-gold/40 bg-gold/5 p-5">

              <p className="text-xs leading-relaxed text-ivory/50">
                This itinerary is an illustrative travel
                plan. Activities, accommodation, transport
                and schedules may be adjusted according
                to your preferences, availability,
                weather and local conditions.
              </p>

            </div>

          </div>

        </div>

        {/* SECTION FOOTNOTE */}

        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-gold/15 pt-7">

          <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/40">
            Terra & Trails — Expedition Collection
          </p>

          <p className="font-serif text-lg italic text-gold/70">
            The journey continues.
          </p>

        </div>

      </Container>
    </section>
  );
}