"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowDown,
  ArrowUpRight,
  Compass,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import Container from "../ui/Container";

import {
  accommodationImages,
} from "../../config/accommodation-images";

import {
  stayCollection,
  stayDestinations,
} from "../../data/stay-collection";

export default function StayHero() {

  const reduceMotion = useReducedMotion();

  return (

    <section className="relative isolate flex min-h-[90svh] items-center overflow-hidden bg-dark text-ivory">

      {/* ==================================
          BACKGROUND IMAGE
      ================================== */}

      <motion.div
        initial={{
          scale: reduceMotion ? 1 : 1.08,
        }}
        animate={{
          scale: 1,
        }}
        transition={{
          duration: reduceMotion ? 0 : 1.8,
          ease: "easeOut",
        }}
        className="absolute inset-0 -z-20"
      >

        <Image
          src={accommodationImages.maldives.resort}
          alt="Illustrative luxury resort"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

      </motion.div>

      {/* Background Overlays */}

      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/85 via-black/45 to-black/15" />

      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-dark/90 via-transparent to-black/30" />

      

      <Container className="relative w-full pb-32 pt-40">

        <motion.div
          initial={{
            opacity: 0,
            y: reduceMotion ? 0 : 25,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.8,
          }}
          className="max-w-5xl"
        >

          {/* Eyebrow */}

          <div className="mb-8 flex items-center gap-4">

            <span className="h-px w-12 bg-gold" />

            <p className="text-[10px] uppercase tracking-[0.25em] text-gold md:text-xs">

              Terra & Trails — The Stay Collection

            </p>

          </div>

          {/* Main Heading */}

          <h1 className="font-serif text-[clamp(4rem,9vw,9rem)] leading-[0.85] tracking-tight">

            Extraordinary stays.

            <span className="mt-4 block italic text-gold">

              Beyond the ordinary.

            </span>

          </h1>

          {/* Description */}

          <p className="mt-8 max-w-xl text-sm leading-loose text-ivory/75 md:text-base">

            From secluded wilderness lodges
            and private island retreats to
            intimate mountain hideaways,
            discover exceptional places that
            become part of your journey.

          </p>

          {/* Hero Buttons */}

          <div className="mt-10 flex flex-wrap items-center gap-7">

            <a
              href="#stay-collection"
              className="group inline-flex items-center gap-5 bg-gold px-7 py-5 text-[10px] font-semibold uppercase tracking-[0.15em] text-dark transition-colors hover:bg-ivory"
            >

              Explore the Collection

              <ArrowDown
                size={17}
                strokeWidth={1.5}
                className="transition-transform group-hover:translate-y-1"
              />

            </a>

            <Link
              href="/journeys/#bespoke-journeys"
              className="group inline-flex items-center gap-3 border-b border-gold/50 pb-2 text-[10px] uppercase tracking-widest text-ivory"
            >

              Personalise Your Stay

              <ArrowUpRight
                size={16}
                className="text-gold transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />

            </Link>

          </div>

        </motion.div>

      </Container>

      {/* ==================================
          HERO BOTTOM INFORMATION
      ================================== */}

      <div className="absolute bottom-0 left-0 right-0 border-t border-white/15">

        <Container className="flex items-center justify-between gap-5 py-6">

          <div className="flex items-center gap-3">

            <Compass
              size={23}
              strokeWidth={1}
              className="text-gold"
            />

            <span className="hidden text-[10px] uppercase tracking-widest text-ivory/60 sm:block">

              Extraordinary Places

            </span>

          </div>

          <div className="flex items-center gap-8">

            <div>

              <p className="font-serif text-3xl text-gold">

                {String(
                  stayCollection.length
                ).padStart(2, "0")}

              </p>

              <p className="text-[9px] uppercase tracking-wider text-ivory/50">

                Unique Stays

              </p>

            </div>

            <span className="h-10 w-px bg-white/20" />

            <div>

              <p className="font-serif text-3xl text-gold">

                {String(
                  stayDestinations.length - 1
                ).padStart(2, "0")}

              </p>

              <p className="text-[9px] uppercase tracking-wider text-ivory/50">

                Destinations

              </p>

            </div>

          </div>

        </Container>

      </div>

    </section>

  );
}