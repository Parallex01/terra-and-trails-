import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  MapPin,
} from "lucide-react";

import type { Destination } from "../../types/destination";

interface DestinationCardProps {
  destination: Destination;
}

export default function DestinationCard({
  destination,
}: DestinationCardProps) {
  return (
    <article className="group h-full">
      <Link
        href={`/destinations/${destination.slug}`}
        className="
          flex h-full flex-col
          overflow-hidden
          border border-forest/10
          bg-[#faf7f0]
          transition-all duration-500
          hover:border-forest/30
          hover:shadow-xl
          motion-safe:hover:-translate-y-1
        "
      >
        {/* ==================================
            DESTINATION IMAGE
        ================================== */}

        <div
          className="
            relative aspect-[4/3]
            overflow-hidden
            bg-forest
          "
        >
          <Image
            src={destination.image}
            alt={`${destination.name} travel destination`}
            fill
            sizes="
              (max-width: 640px) 100vw,
              (max-width: 1024px) 50vw,
              33vw
            "
            className="
              object-cover
              transition-transform
              duration-[1200ms]
              ease-out
              motion-safe:group-hover:scale-110
            "
            style={{
              objectPosition:
                destination.position ?? "center",
            }}
          />

          {/* Image Gradient */}

          <div
            className="
              absolute inset-0
              bg-linear-to-t
              from-black/35
              via-transparent
              to-black/10
            "
          />

          {/* Region Label */}

          <div
            className="
              absolute left-5 top-5
              flex items-center gap-2
              bg-dark/65
              px-4 py-2.5
              text-[10px]
              font-medium uppercase
              tracking-[0.15em]
              text-ivory
              backdrop-blur-md
            "
          >
            <MapPin
              size={14}
              strokeWidth={1.5}
              className="text-gold"
            />

            {destination.region}
          </div>

          {/* Image Hover Overlay */}

          <div
            className="
              absolute inset-0
              flex items-center justify-center
              bg-black/20
              opacity-0
              transition-opacity duration-500
              group-hover:opacity-100
              group-focus-within:opacity-100
            "
          >
            <span
              className="
                flex h-16 w-16
                items-center justify-center
                rounded-full
                border border-white/70
                text-white
                backdrop-blur-sm
                transition-transform duration-500
                motion-safe:scale-75
                motion-safe:group-hover:scale-100
              "
            >
              <ArrowUpRight
                size={28}
                strokeWidth={1.3}
              />
            </span>
          </div>
        </div>

        {/* ==================================
            DESTINATION INFORMATION
        ================================== */}

        <div
          className="
            flex flex-1 flex-col
            p-6 md:p-7
          "
        >
          {/* Country and Duration */}

          <div
            className="
              flex items-center
              justify-between gap-3
            "
          >
            <p
              className="
                text-[11px]
                font-semibold uppercase
                tracking-[0.18em]
                text-forest/70
              "
            >
              {destination.country}
            </p>

            <div
              className="
                flex shrink-0 items-center gap-2
                text-xs text-charcoal/65
              "
            >
              <Clock
                size={15}
                strokeWidth={1.5}
              />

              <span>
                {destination.idealDuration}
              </span>
            </div>
          </div>

          {/* Destination Name */}

          <div
            className="
              mt-5 flex items-center
              justify-between gap-3
            "
          >
            <h3
              className="
                font-serif
                text-4xl leading-none
                tracking-[-0.02em]
                text-forest
                xl:text-5xl
              "
            >
              {destination.name}
            </h3>

            <span
              className="
                flex h-11 w-11 shrink-0
                items-center justify-center
                rounded-full
                border border-forest/30
                text-forest
                transition-all duration-300
                group-hover:border-forest
                group-hover:bg-forest
                group-hover:text-ivory
              "
            >
              <ArrowUpRight
                size={21}
                strokeWidth={1.4}
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:rotate-12
                "
              />
            </span>
          </div>

          {/* Italic Tagline */}

          <p
            className="
              mt-3 font-serif
              text-xl italic
              leading-relaxed
              text-forest/80
              md:text-2xl
            "
          >
            {destination.tagline}
          </p>

          {/* Description */}

          <p
            className="
              mt-4 flex-1
              text-sm leading-7
              text-charcoal/70
            "
          >
            {destination.description}
          </p>

          {/* Experience Tags */}

          <div
            className="
              mt-6 flex flex-wrap
              items-center gap-2
            "
          >
            {destination.experiences
              .slice(0, 2)
              .map((experience) => (
                <span
                  key={experience}
                  className="
                    border border-forest/15
                    px-3 py-2
                    text-[10px]
                    font-medium
                    text-forest/75
                    transition-colors duration-300
                    group-hover:border-forest/30
                  "
                >
                  {experience}
                </span>
              ))}
          </div>

          {/* ==================================
              BEST TIME TO VISIT
          ================================== */}

          <div
            className="
              mt-7 flex items-start gap-3
              border-t border-forest/15
              pt-5
            "
          >
            <CalendarDays
              size={19}
              strokeWidth={1.4}
              className="mt-1 shrink-0 text-forest"
            />

            <div>
              <p
                className="
                  text-[10px]
                  font-semibold uppercase
                  tracking-[0.15em]
                  text-charcoal/50
                "
              >
                Best Time to Visit
              </p>

              <p
                className="
                  mt-1 text-xs
                  font-medium text-forest
                "
              >
                {destination.bestTime}
              </p>
            </div>
          </div>

        </div>
      </Link>
    </article>
  );
}