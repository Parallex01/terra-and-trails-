"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Compass,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import type { Tour } from "../../types/tour";

interface TourCardProps {
  tour: Tour;
  index?: number;
}

// ========================================
// TOUR CARD
// ========================================

export default function TourCard({
  tour,
  index = 0,
}: TourCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      layout={!reduceMotion}
      initial={{
        opacity: 0,
        y: reduceMotion ? 0 : 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        scale: reduceMotion ? 1 : 0.96,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.5,
        delay: reduceMotion
          ? 0
          : Math.min(index * 0.06, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex h-full flex-col"
    >

      {/* ==================================
          JOURNEY IMAGE
      ================================== */}

      <Link
        href={`/journeys/${tour.slug}/`}
        aria-label={`Explore ${tour.title}`}
        className="relative isolate block aspect-[4/4.8] overflow-hidden bg-forest"
      >

        <Image
          src={tour.image}
          alt={`${tour.destination} travel landscape`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105"
          style={{
            objectPosition:
              tour.position ?? "center",
          }}
        />

        {/* Image Overlay */}

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25" />

        {/* Journey Badge */}

        {tour.badge && (

          <div className="absolute left-5 top-5 border border-white/25 bg-[#101412]/60 px-4 py-3 backdrop-blur-md">

            <p className="text-[9px] uppercase tracking-[0.15em] text-ivory">

              {tour.badge}

            </p>

          </div>

        )}

        {/* Journey Number */}

        <span className="absolute right-5 top-5 font-serif text-3xl text-ivory/90">

          {String(tour.id).padStart(2, "0")}

        </span>

        {/* Image Bottom Information */}

        <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between gap-4 p-6">

          <div>

            <div className="mb-2 flex items-center gap-2">

              <MapPin
                size={13}
                strokeWidth={1.5}
                className="text-gold"
              />

              <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/80">

                {tour.region}

              </p>

            </div>

            <p className="font-serif text-4xl italic text-ivory">

              {tour.destination}

            </p>

          </div>

          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-ivory/50 text-ivory transition-all duration-500 group-hover:border-gold group-hover:bg-gold group-hover:text-dark">

            <ArrowUpRight
              size={21}
              strokeWidth={1.3}
            />

          </div>

        </div>

      </Link>

      {/* ==================================
          JOURNEY INFORMATION
      ================================== */}

      <div className="flex flex-1 flex-col pt-6">

        {/* Category & Duration */}

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div className="flex items-center gap-2 text-forest/65">

            <Compass
              size={14}
              strokeWidth={1.4}
            />

            <span className="text-[10px] uppercase tracking-[0.15em]">

              {tour.category}

            </span>

          </div>

          <div className="flex items-center gap-2 text-forest/65">

            <CalendarDays
              size={14}
              strokeWidth={1.4}
            />

            <span className="text-[10px] uppercase tracking-[0.12em]">

              {tour.duration} Days / {tour.nights} Nights

            </span>

          </div>

        </div>

        {/* Journey Title */}

        <Link
          href={`/journeys/${tour.slug}/`}
          className="mt-4 block"
        >

          <h3 className="font-serif text-[clamp(2rem,3vw,3rem)] leading-none text-forest transition-colors duration-300 hover:text-[#8c7046]">

            {tour.title}

          </h3>

        </Link>

        {/* Subtitle */}

        <p className="mt-3 font-serif text-xl italic leading-relaxed text-charcoal/65">

          {tour.subtitle}

        </p>

        {/* Description */}

        <p className="mb-6 mt-4 text-sm leading-[1.9] text-charcoal/65">

          {tour.description}

        </p>

        {/* Bottom Action */}

        <div className="mt-auto border-t border-forest/15 pt-5">

          <Link
            href={`/journeys/${tour.slug}/`}
            className="group/link flex items-center justify-between gap-4 text-forest transition-colors hover:text-[#8c7046]"
          >

            <span className="text-[11px] font-semibold uppercase tracking-[0.15em]">

              Explore Journey

            </span>

            <ArrowUpRight
              size={19}
              strokeWidth={1.4}
              className="transition-transform duration-300 group-hover/link:-translate-y-1 group-hover/link:translate-x-1"
            />

          </Link>

        </div>

      </div>

    </motion.article>
  );
}