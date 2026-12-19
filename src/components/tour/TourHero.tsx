"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowDown,
  ArrowUpRight,
  Compass,
  ChevronRight,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import Container from "../ui/Container";

import {
  journeyImages,
} from "../../config/journey-images";

// ========================================
// JOURNEYS HERO
// ========================================

export default function TourHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="journeys-hero"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-dark text-ivory"
    >

      {/* ==================================
          CINEMATIC BACKGROUND
      ================================== */}

      <motion.div
        initial={{
          scale: reduceMotion ? 1 : 1.12,
        }}
        animate={{
          scale: 1,
        }}
        transition={{
          duration: reduceMotion ? 0 : 2.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 -z-30"
      >

        <Image
          src={journeyImages.hero.main}
          alt="Wilderness landscape"
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{
            objectPosition: "center 55%",
          }}
        />

      </motion.div>

      {/* ==================================
          BACKGROUND OVERLAYS
      ================================== */}

      <div className="absolute inset-0 -z-20 bg-black/20" />

      <div className="absolute inset-0 -z-20 bg-gradient-to-r from-[#101412]/95 via-[#101412]/50 to-transparent" />

      <div className="absolute inset-0 -z-20 bg-gradient-to-t from-[#101412]/90 via-transparent to-[#101412]/30" />

    

      {/* ==================================
          HERO MAIN CONTENT
      ================================== */}

      <Container className="relative z-10 w-full pb-36 pt-40 md:pb-40 md:pt-44">

        <div className="max-w-5xl">

          {/* Eyebrow */}

          <motion.div
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.2,
            }}
            className="mb-8 flex items-center gap-4"
          >

            <span className="h-px w-8 bg-gold sm:w-12" />

            <span className="text-[10px] font-medium uppercase tracking-[0.25em] text-gold md:text-xs">

              The Art of Extraordinary Travel

            </span>

          </motion.div>

          {/* ==================================
              MAIN HEADING
          ================================== */}

          <h1 className="font-serif text-[clamp(4rem,8.8vw,9rem)] font-normal leading-[0.88] tracking-[-0.035em]">

            <span className="block overflow-hidden pb-3">

              <motion.span
                initial={{
                  y: reduceMotion ? 0 : "110%",
                  opacity: 0,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 1,
                  delay: reduceMotion ? 0 : 0.3,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >

                Not just a trip.

              </motion.span>

            </span>

            <span className="block overflow-hidden pb-5">

              <motion.span
                initial={{
                  y: reduceMotion ? 0 : "110%",
                  opacity: 0,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 1,
                  delay: reduceMotion ? 0 : 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block italic text-[#e1c89f]"
              >

                A journey.

              </motion.span>

            </span>

          </h1>

          {/* ==================================
              HERO DESCRIPTION
          ================================== */}

          <motion.p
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
              delay: reduceMotion ? 0 : 0.8,
            }}
            className="mt-6 max-w-xl font-serif text-xl italic leading-relaxed text-ivory/80 md:text-[27px]"
          >

            For those who seek more than a destination.
            Discover thoughtfully curated journeys that
            change the way you see the world.

          </motion.p>

          {/* ==================================
              HERO ACTIONS
          ================================== */}

          <motion.div
            initial={{
              opacity: 0,
              y: reduceMotion ? 0 : 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 1,
            }}
            className="mt-10 flex flex-wrap items-center gap-6"
          >

            <a
              href="#journey-collection"
              className="group inline-flex items-center justify-center gap-7 border border-gold bg-gold px-7 py-5 text-[11px] font-semibold uppercase tracking-[0.15em] text-dark transition-all duration-300 hover:bg-transparent hover:text-gold md:px-9"
            >

              Explore Our Journeys

              <ArrowUpRight
                size={19}
                strokeWidth={1.5}
                className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />

            </a>

            <a
              href="#bespoke-journeys"
              className="group inline-flex items-center gap-3 border-b border-ivory/40 pb-2 text-xs uppercase tracking-[0.15em] text-ivory/80 transition-colors hover:border-gold hover:text-gold"
            >

              Tailor Your Journey

              <ArrowUpRight
                size={15}
                strokeWidth={1.4}
              />

            </a>

          </motion.div>

        </div>

      </Container>

      {/* ==================================
          RIGHT SIDE EXPEDITION DETAILS
      ================================== */}

      <motion.div
        initial={{
          opacity: 0,
          x: reduceMotion ? 0 : 25,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: reduceMotion ? 0 : 0.8,
          delay: reduceMotion ? 0 : 1.1,
        }}
        className="absolute bottom-32 right-[8%] z-10 hidden text-right xl:block"
      >

        <Compass
          size={55}
          strokeWidth={0.7}
          className="ml-auto text-gold/80"
        />

        <p className="mt-6 font-serif text-5xl text-ivory">

          09

          <span className="ml-2 font-serif text-2xl italic text-gold">

            Journeys

          </span>

        </p>

        <p className="mt-3 text-[10px] uppercase tracking-[0.25em] text-ivory/50">

          The Signature Collection

        </p>

      </motion.div>

      {/* ==================================
          HERO BOTTOM BAR
      ================================== */}

      <div className="absolute bottom-0 left-0 right-0 z-20">

        <Container>

          <div className="flex items-center justify-between gap-5 border-t border-ivory/20 py-6 md:py-8">

            {/* Breadcrumb */}

            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-3"
            >

              <Link
                href="/"
                className="text-[10px] uppercase tracking-[0.15em] text-ivory/50 transition-colors hover:text-gold"
              >

                Home

              </Link>

              <ChevronRight
                size={12}
                className="text-gold/60"
              />

              <span
                aria-current="page"
                className="text-[10px] uppercase tracking-[0.15em] text-gold"
              >

                Journeys

              </span>

            </nav>

            {/* Edition */}

            <p className="hidden text-[10px] uppercase tracking-[0.2em] text-ivory/40 lg:block">

              Terra & Trails — Expedition Collection

            </p>

            {/* Scroll Indicator */}

            <a
              href="#journey-collection"
              className="group flex items-center gap-4"
            >

              <span className="hidden text-[10px] uppercase tracking-[0.2em] text-ivory/60 transition-colors group-hover:text-gold sm:block">

                Scroll to Explore

              </span>

              <motion.span
                animate={
                  reduceMotion
                    ? { y: 0 }
                    : { y: [0, 5, 0] }
                }
                transition={{
                  duration: 2,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold transition-colors group-hover:bg-gold group-hover:text-dark"
              >

                <ArrowDown
                  size={17}
                  strokeWidth={1.5}
                />

              </motion.span>

            </a>

          </div>

        </Container>

      </div>

    </section>
  );
}