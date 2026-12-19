"use client";

import Image from "next/image";

import {
  Compass,
  CalendarDays,
  MapPin,
  Gem,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import Container from "../ui/Container";

import TripPlannerForm from "../forms/TripPlannerForm";

import {
  journeyImages,
} from "../../config/journey-images";

// ========================================
// BESPOKE JOURNEY FEATURES
// ========================================

const features = [
  {
    icon: Compass,

    title: "Entirely Personal",

    description:
      "Designed around your interests, preferences and individual travel aspirations.",
  },

  {
    icon: CalendarDays,

    title: "At Your Own Pace",

    description:
      "Flexible itineraries with the freedom to explore without unnecessary schedules.",
  },

  {
    icon: MapPin,

    title: "Beyond the Expected",

    description:
      "Discover meaningful encounters, hidden places and extraordinary local experiences.",
  },

  {
    icon: Gem,

    title: "Thoughtfully Curated",

    description:
      "Considered stays, experiences and details that make every journey feel personal.",
  },
];

// ========================================
// BESPOKE JOURNEYS SECTION
// ========================================

export default function BespokeJourneys() {
  const reduceMotion = useReducedMotion();

  return (

    <section
      id="bespoke-journeys"
      className="relative isolate overflow-hidden bg-forest text-ivory"
    >

      {/* ==================================
          DECORATIVE BACKGROUND
      ================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-20 -z-10 h-[600px] w-[600px] rounded-full border border-gold/5"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-32 -z-10 h-[500px] w-[500px] rounded-full border border-gold/5"
      />

      <Container className="section-padding">

        {/* ==================================
            SECTION HEADER
        ================================== */}

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="mb-12 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end"
        >

          <div>

            <div className="mb-6 flex items-center gap-4">

              <span className="h-px w-10 bg-gold/60" />

              <p className="text-[10px] uppercase tracking-[0.25em] text-gold md:text-xs">

                02 — Beyond the Itinerary

              </p>

            </div>

            <h2 className="font-serif text-[clamp(3.8rem,7.5vw,8rem)] leading-[0.9] tracking-tight">

              Your journey.

              <span className="mt-2 block italic text-gold">

                Your way.

              </span>

            </h2>

          </div>

          <p className="max-w-md font-serif text-xl italic leading-relaxed text-ivory/65 md:text-2xl">

            Some journeys cannot be found in a
            brochure. They begin with a conversation,
            a curiosity and a desire to experience
            something different.

          </p>

        </motion.div>

        {/* ==================================
            MAIN SPLIT LAYOUT
        ================================== */}

        <div className="grid items-start border border-gold/20 lg:grid-cols-[1fr_1fr]">

          {/* ==================================
              LEFT SIDE — IMMERSIVE IMAGE
          ================================== */}

          <div className="relative isolate flex min-h-[500px] flex-col justify-end overflow-hidden bg-dark lg:sticky lg:top-24 lg:min-h-[780px]">

            <Image
              src={journeyImages.bespoke.background}
              alt="An open road through a scenic landscape"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="-z-30 object-cover"
              style={{
                objectPosition: "center",
              }}
            />

            {/* Image Overlays */}

            <div className="absolute inset-0 -z-20 bg-black/20" />

            <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#101412] via-[#101412]/60 to-transparent" />

            <div className="absolute inset-0 -z-20 bg-gradient-to-b from-black/30 to-transparent" />

            {/* Top Image Label */}

            <div className="absolute left-7 right-7 top-8 flex items-center justify-between gap-4 md:left-10 md:right-10 md:top-10">

              <div className="flex items-center gap-3">

                <span className="h-2 w-2 rounded-full bg-gold" />

                <span className="text-[9px] uppercase tracking-[0.2em] text-ivory/80">

                  The Art of Personal Travel

                </span>

              </div>

              <Compass
                size={40}
                strokeWidth={0.7}
                className="text-gold/80"
              />

            </div>

            {/* Image Content */}

            <div className="p-7 md:p-10 xl:p-12">

              <p className="mb-5 text-[10px] uppercase tracking-[0.25em] text-gold">

                A World Without Limits

              </p>

              <h3 className="font-serif text-5xl leading-[0.95] text-ivory md:text-6xl xl:text-7xl">

                Made for

                <span className="block italic text-gold">

                  the curious.

                </span>

              </h3>

              <p className="mt-6 max-w-md font-serif text-xl italic leading-relaxed text-ivory/70">

                No two travellers are alike.
                Why should their journeys be?

              </p>

              {/* Feature Grid */}

              <div className="mt-10 grid gap-x-7 gap-y-8 border-t border-ivory/20 pt-8 sm:grid-cols-2">

                {features.map((feature) => {

                  const Icon = feature.icon;

                  return (

                    <div key={feature.title}>

                      <Icon
                        size={24}
                        strokeWidth={1.2}
                        className="mb-4 text-gold"
                      />

                      <h4 className="font-serif text-xl text-ivory">

                        {feature.title}

                      </h4>

                      <p className="mt-2 text-xs leading-relaxed text-ivory/55">

                        {feature.description}

                      </p>

                    </div>

                  );

                })}

              </div>

            </div>

          </div>

          {/* ==================================
              RIGHT SIDE — JOURNEY PLANNER
          ================================== */}

          <div className="relative flex min-h-[650px] items-center bg-[#10251f] px-6 py-10 sm:px-10 md:py-14 xl:min-h-[780px] xl:px-14">

            <TripPlannerForm />

          </div>

        </div>

        {/* ==================================
            SECTION BOTTOM
        ================================== */}

        <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-gold/15 pt-7 md:flex-row md:items-center">

          <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/40">

            Terra & Trails — Bespoke Travel Collection

          </p>

          <p className="font-serif text-lg italic text-gold/70">

            Your world. Your rhythm. Your story.

          </p>

        </div>

      </Container>

    </section>

  );
}