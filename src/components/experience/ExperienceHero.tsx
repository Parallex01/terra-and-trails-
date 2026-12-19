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
  experienceImages,
} from "../../config/experience-images";

export default function ExperienceHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience-hero"
      className="
        relative isolate
        flex min-h-[100svh]
        items-center
        overflow-hidden
        bg-dark text-ivory
      "
    >
      {/* ==================================
          BACKGROUND IMAGE
      ================================== */}

      <motion.div
        initial={
          reduceMotion
            ? false
            : { scale: 1.08 }
        }
        animate={{ scale: 1 }}
        transition={{
          duration: reduceMotion ? 0 : 2.5,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="absolute inset-0 -z-30"
      >
        <Image
          src={experienceImages.hero.main}
          alt="Lion in its natural wilderness habitat"
          fill
          priority
          sizes="100vw"
          className="
            object-cover
            object-[65%_center]
            md:object-center
          "
        />
      </motion.div>

      {/* ==================================
          CINEMATIC OVERLAYS
      ================================== */}

      <div
        className="
          absolute inset-0 -z-20
          bg-gradient-to-r
          from-black/85
          via-black/45
          to-black/10
        "
      />

      <div
        className="
          absolute inset-0 -z-20
          bg-gradient-to-t
          from-dark
          via-transparent
          to-black/40
        "
      />

      <div
        className="
          absolute inset-0 -z-20
          bg-[#142e29]/15
        "
      />

      
      
      {/* ==================================
          MAIN HERO CONTENT
      ================================== */}

      <Container className="relative w-full">
        <div
          className="
            grid items-center
            gap-12
            pb-40 pt-40
            lg:grid-cols-[1fr_auto]
            lg:pb-36 lg:pt-32
          "
        >
          <div className="max-w-[850px]">

            {/* EYEBROW */}

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 15 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: reduceMotion ? 0 : 0.2,
              }}
              className="
                mb-8 flex items-center gap-4
                sm:mb-10
              "
            >
              <span className="h-px w-10 bg-gold sm:w-14" />

              <span
                className="
                  text-[10px] font-medium
                  uppercase tracking-[0.3em]
                  text-gold
                  sm:text-xs
                "
              >
                Beyond the Ordinary
              </span>
            </motion.div>

            {/* MAIN HEADING */}

            <motion.h1
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 35 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 1,
                delay: reduceMotion ? 0 : 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="
                font-serif font-medium
                text-[clamp(3.6rem,7.5vw,8rem)]
                leading-[0.95]
                tracking-[-0.035em]
                text-ivory
              "
            >
              Life is not

              <span className="block">
                measured in miles.
              </span>

              <span
                className="
                  mt-2 block
                  italic text-gold
                "
              >
                But in moments.
              </span>
            </motion.h1>

            {/* DESCRIPTION */}

            <motion.p
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: reduceMotion ? 0 : 0.65,
              }}
              className="
                mt-8 max-w-[550px]
                text-sm leading-[1.9]
                text-ivory/75
                sm:mt-10 sm:text-base
                lg:text-lg
              "
            >
              From encounters with the untamed
              to moments of extraordinary stillness,
              discover experiences that change the
              way you see the world.
            </motion.p>

            {/* ==================================
                HERO BUTTONS
            ================================== */}

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: reduceMotion ? 0 : 0.85,
              }}
              className="
                mt-10 flex flex-col
                items-start gap-6
                sm:flex-row sm:items-center
                sm:gap-9
              "
            >
              {/* PRIMARY BUTTON */}

              <Link
                href="#experience-collection"
                className="
                  group inline-flex
                  items-center justify-center gap-5
                  bg-gold px-7 py-4
                  text-[11px] font-semibold
                  uppercase tracking-[0.15em]
                  text-dark
                  transition-all duration-300
                  hover:bg-[#d9ba89]
                  sm:px-9 sm:py-5
                "
              >
                Explore Experiences

                <ArrowUpRight
                  size={19}
                  strokeWidth={1.5}
                  className="
                    transition-transform
                    duration-300
                    group-hover:-translate-y-1
                    group-hover:translate-x-1
                  "
                />
              </Link>

              {/* SECONDARY BUTTON */}

              <Link
                href="/journeys/#bespoke-journeys"
                className="
                  group inline-flex
                  items-center gap-3
                  border-b border-gold/50
                  pb-2
                  text-[11px] font-medium
                  uppercase tracking-[0.15em]
                  text-ivory
                  transition-colors duration-300
                  hover:border-gold
                  hover:text-gold
                "
              >
                Plan Your Journey

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.5}
                  className="
                    text-gold
                    transition-transform
                    duration-300
                    group-hover:-translate-y-0.5
                    group-hover:translate-x-0.5
                  "
                />
              </Link>
            </motion.div>
          </div>

          {/* ==================================
              RIGHT SIDE EXPEDITION DETAILS
          ================================== */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, x: 20 }
            }
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: reduceMotion ? 0 : 1,
            }}
            className="
              hidden flex-col items-center
              self-end pb-8
              xl:flex
            "
          >
            {/* COMPASS */}

            <div
              className="
                relative flex
                h-24 w-24
                items-center justify-center
                rounded-full
                border border-gold/40
              "
            >
              <div
                className="
                  absolute inset-2
                  rounded-full
                  border border-gold/20
                "
              />

              <Compass
                size={46}
                strokeWidth={0.7}
                className="text-gold"
              />
            </div>

            <div className="my-6 h-16 w-px bg-gold/40" />

            <span
              className="
                font-serif text-6xl
                leading-none text-ivory
              "
            >
              24
            </span>

            <span
              className="
                mt-3 text-[9px]
                uppercase tracking-[0.25em]
                text-gold
              "
            >
              Curated Experiences
            </span>

            <div className="my-6 h-10 w-px bg-gold/30" />

            <span className="font-serif text-4xl text-ivory">
              08
            </span>

            <span
              className="
                mt-2 text-[9px]
                uppercase tracking-[0.25em]
                text-gold
              "
            >
              Ways to Explore
            </span>
          </motion.div>
        </div>
      </Container>

      {/* ==================================
          BOTTOM HERO INFORMATION
      ================================== */}

      <div className="absolute inset-x-0 bottom-0">
        <Container>
          <div
            className="
              flex items-center justify-between
              gap-6
              border-t border-white/15
              py-6 sm:py-8
            "
          >
            {/* BREADCRUMB */}

            <div
              className="
                flex items-center gap-2
                text-[10px]
                uppercase tracking-[0.12em]
                sm:gap-3
              "
            >
              <Link
                href="/"
                className="
                  text-ivory/50
                  transition-colors
                  hover:text-gold
                "
              >
                Home
              </Link>

              <ChevronRight
                size={12}
                className="text-gold/60"
              />

              <span className="text-gold">
                Experiences
              </span>
            </div>

            {/* SCROLL INDICATOR */}

            <Link
              href="#experience-collection"
              className="
                group flex items-center gap-4
                text-ivory/60
                transition-colors
                hover:text-gold
              "
            >
              <span
                className="
                  hidden text-[10px]
                  uppercase tracking-[0.2em]
                  sm:block
                "
              >
                Scroll to Discover
              </span>

              <div
                className="
                  flex h-10 w-10
                  items-center justify-center
                  rounded-full
                  border border-gold/40
                  transition-colors duration-300
                  group-hover:border-gold
                  group-hover:bg-gold
                  group-hover:text-dark
                "
              >
                <motion.div
                  animate={
                    reduceMotion
                      ? { y: 0 }
                      : { y: [0, 4, 0] }
                  }
                  transition={{
                    duration: 1.8,
                    repeat: reduceMotion
                      ? 0
                      : Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <ArrowDown
                    size={17}
                    strokeWidth={1.5}
                  />
                </motion.div>
              </div>
            </Link>

            {/* EDITORIAL LABEL */}

            <div
              className="
                hidden items-center gap-3
                lg:flex
              "
            >
              <span className="h-1.5 w-1.5 rounded-full bg-gold" />

              <span
                className="
                  text-[10px]
                  uppercase tracking-[0.2em]
                  text-ivory/50
                "
              >
                The Art of Extraordinary Travel
              </span>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}