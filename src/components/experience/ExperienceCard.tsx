"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  MapPin,
  Clock,
  Mountain,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import type {
  Experience,
} from "../../types/experience";

interface ExperienceCardProps {
  experience: Experience;
  index?: number;
}

export default function ExperienceCard({
  experience,
  index = 0,
}: ExperienceCardProps) {
  const reduceMotion = useReducedMotion();

  const href = `/experiences/${experience.slug}/`;

  return (
    <motion.article
      layout={!reduceMotion}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 20,
            }
      }
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: reduceMotion ? 0 : 10,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        delay: reduceMotion
          ? 0
          : Math.min(index, 5) * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="
        group relative flex h-full flex-col
        overflow-hidden
        border border-forest/15
        bg-ivory
        transition-shadow duration-500
        hover:shadow-[0_15px_40px_rgba(20,46,41,0.09)]
      "
    >
      {/* ==================================
          EXPERIENCE IMAGE
      ================================== */}

      <Link
        href={href}
        aria-label={`Explore ${experience.title}`}
        className="
          relative block
          aspect-[4/3]
          overflow-hidden
          bg-forest
        "
      >
        <Image
          src={experience.image}
          alt={`Illustrative photograph for ${experience.title}`}
          fill
          sizes="
            (max-width: 767px) 100vw,
            (max-width: 1023px) 50vw,
            33vw
          "
          style={{
            objectPosition:
              experience.position || "center",
          }}
          className="
            object-cover
            transition-transform
            duration-[1000ms]
            ease-out
            group-hover:scale-105
            motion-reduce:transform-none
          "
        />

        {/* Image Overlay */}

        <div
          className="
            absolute inset-0
            bg-gradient-to-t
            from-black/65
            via-transparent
            to-black/15
            transition-opacity duration-500
          "
        />

        {/* Experience Badge */}

        {experience.badge && (
          <div
            className="
              absolute left-5 top-5
              bg-ivory px-4 py-2.5
              text-[9px] font-semibold
              uppercase tracking-[0.12em]
              text-forest
            "
          >
            {experience.badge}
          </div>
        )}

        {/* Destination */}

        <div
          className="
            absolute bottom-5 left-5
            flex items-center gap-2
            text-ivory
          "
        >
          <MapPin
            size={15}
            strokeWidth={1.5}
            className="text-gold"
          />

          <span
            className="
              text-[10px]
              uppercase tracking-[0.2em]
            "
          >
            {experience.destination}
            {" · "}
            {experience.region}
          </span>
        </div>

        {/* Floating Arrow */}

        <div
          className="
            absolute bottom-5 right-5
            flex h-11 w-11
            items-center justify-center
            rounded-full
            border border-white/40
            bg-black/10
            text-ivory backdrop-blur-sm
            transition-all duration-500
            group-hover:border-gold
            group-hover:bg-gold
            group-hover:text-dark
          "
        >
          <ArrowUpRight
            size={21}
            strokeWidth={1.3}
            className="
              transition-transform duration-300
              group-hover:-translate-y-0.5
              group-hover:translate-x-0.5
            "
          />
        </div>
      </Link>

      {/* ==================================
          EXPERIENCE CONTENT
      ================================== */}

      <div
        className="
          flex flex-1 flex-col
          p-6 sm:p-7
        "
      >
        {/* Category */}

        <p
          className="
            mb-4 text-[10px]
            font-medium uppercase
            tracking-[0.16em]
            text-[#947649]
          "
        >
          {experience.category}
        </p>

        {/* Experience Title */}

        <h3
          className="
            font-serif text-[2rem]
            leading-[1.1]
            tracking-tight
            text-forest
            transition-colors duration-300
            group-hover:text-[#947649]
            xl:text-[2.25rem]
          "
        >
          <Link href={href}>
            {experience.title}
          </Link>
        </h3>

        {/* Subtitle */}

        <p
          className="
            mt-3 font-serif
            text-xl italic
            leading-relaxed
            text-[#947649]
          "
        >
          {experience.subtitle}
        </p>

        {/* Experience Information */}

        <div
          className="
            mt-6 flex flex-wrap
            items-center gap-x-5 gap-y-3
          "
        >
          <div
            className="
              flex items-center gap-2
              text-charcoal/70
            "
          >
            <Clock
              size={15}
              strokeWidth={1.4}
              className="text-[#947649]"
            />

            <span className="text-[11px]">
              {experience.duration}
            </span>
          </div>

          <div
            className="
              flex items-center gap-2
              text-charcoal/70
            "
          >
            <Mountain
              size={16}
              strokeWidth={1.4}
              className="text-[#947649]"
            />

            <span className="text-[11px]">
              {experience.difficulty}
            </span>
          </div>
        </div>

        {/* Description */}

        <p
          className="
            mb-7 mt-5
            text-sm leading-[1.85]
            text-charcoal/65
          "
        >
          {experience.description}
        </p>

        {/* ==================================
            EXPLORE EXPERIENCE LINK
        ================================== */}

        <div
          className="
            mt-auto
            border-t border-forest/15
            pt-5
          "
        >
          <Link
            href={href}
            className="
              group/link flex
              items-center justify-between
              gap-4
              text-[10px] font-semibold
              uppercase tracking-[0.13em]
              text-forest
              transition-colors duration-300
              hover:text-[#947649]
            "
          >
            Explore Experience

            <span
              className="
                flex h-10 w-10
                shrink-0 items-center
                justify-center
                rounded-full
                border border-forest/20
                transition-all duration-300
                group-hover/link:border-forest
                group-hover/link:bg-forest
                group-hover/link:text-gold
              "
            >
              <ArrowUpRight
                size={18}
                strokeWidth={1.4}
              />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}