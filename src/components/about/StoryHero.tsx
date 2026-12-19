"use client";

import Image from "next/image";

import {
  ArrowDown,
  Compass,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import Container from "../ui/Container";

import {
  storyImages,
} from "../../config/story-images";

export default function StoryHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="story-hero"
      className="
        relative isolate
        flex min-h-[100svh]
        items-center justify-center
        overflow-hidden
        bg-dark text-ivory
      "
    >
      {/* ==================================
          BACKGROUND IMAGE
      ================================== */}

      <motion.div
        initial={{
          scale: reduceMotion ? 1 : 1.12,
        }}
        animate={{
          scale: 1,
        }}
        transition={{
          duration: reduceMotion ? 0 : 2.5,
          ease: "easeOut",
        }}
        className="absolute inset-0 -z-30"
      >
        <Image
          src={storyImages.hero.desktop}
          alt="Expansive natural landscape"
          fill
          priority
          sizes="100vw"
          className="
            hidden object-cover
            object-center md:block
          "
        />

        <Image
          src={storyImages.hero.mobile}
          alt="Expansive natural landscape"
          fill
          priority
          sizes="100vw"
          className="
            object-cover object-center
            md:hidden
          "
        />
      </motion.div>

      {/* ==================================
          CINEMATIC OVERLAYS
      ================================== */}

      <div
        className="
          absolute inset-0 -z-20
          bg-black/35
        "
      />

      <div
        className="
          absolute inset-0 -z-20
          bg-gradient-to-t
          from-dark/95
          via-dark/10
          to-black/45
        "
      />

      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(
              ellipse at center,
              transparent 10%,
              rgba(16, 20, 18, 0.4) 100%
            )
          `,
        }}
      />

      {/* ==================================
          MAIN HERO CONTENT
      ================================== */}

      <Container
        className="
          relative w-full
          pb-32 pt-36
          text-center
          md:pb-36 md:pt-40
        "
      >
        <div className="mx-auto max-w-6xl">

          {/* Decorative Compass */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              scale: reduceMotion ? 1 : 0.8,
            }}
            animate={{
              opacity: 1,
              scale: 1,
            }}
            transition={{
              duration: reduceMotion ? 0 : 1,
            }}
            className="
              relative mx-auto mb-9
              flex h-20 w-20
              items-center justify-center
              md:h-24 md:w-24
            "
          >
            <div
              className="
                absolute inset-0
                rounded-full
                border border-gold/30
              "
            />

            <div
              className="
                absolute inset-2
                rounded-full
                border border-gold/20
              "
            />

            <Compass
              size={40}
              strokeWidth={0.9}
              className="text-gold"
            />
          </motion.div>

          {/* ==================================
              EYEBROW
          ================================== */}

          <motion.div
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : 0.2,
            }}
            className="
              mb-7 flex items-center
              justify-center gap-4
              md:mb-10
            "
          >
            <span
              className="
                h-px w-6
                bg-gold/70 md:w-12
              "
            />

            <p
              className="
                text-[9px]
                uppercase tracking-[0.25em]
                text-gold
                md:text-xs
                md:tracking-[0.35em]
              "
            >
              The Story Behind the Journey
            </p>

            <span
              className="
                h-px w-6
                bg-gold/70 md:w-12
              "
            />
          </motion.div>

          {/* ==================================
              MAIN HEADING
          ================================== */}

          <h1
            className="
              font-serif
              text-[clamp(3.5rem,7.5vw,8rem)]
              leading-[0.95]
              tracking-tight
            "
          >
            <span className="block overflow-hidden">
              <motion.span
                initial={{
                  y: reduceMotion ? 0 : "110%",
                  opacity: reduceMotion ? 1 : 0,
                }}
                animate={{
                  y: 0,
                  opacity: 1,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 1,
                  delay: reduceMotion ? 0 : 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block pb-2"
              >
                Born from curiosity.
              </motion.span>
            </span>

            <span
              className="
                mt-2 block
                overflow-hidden
                md:mt-3
              "
            >
              <motion.span
                initial={{
                  y: reduceMotion ? 0 : "110%",
                  opacity: reduceMotion ? 1 : 0,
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
                className="
                  block pb-4
                  italic text-gold
                "
              >
                Inspired by the world.
              </motion.span>
            </span>
          </h1>

          {/* ==================================
              DESCRIPTION
          ================================== */}

          <motion.p
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 0.8,
            }}
            className="
              mx-auto mt-7
              max-w-2xl
              text-sm leading-[1.9]
              text-ivory/80
              md:mt-9 md:text-base
              lg:text-lg
            "
          >
            For those who believe that travel
            is not simply about where you go,
            but who you become along the way.
          </motion.p>

          {/* ==================================
              DISCOVER OUR STORY BUTTON
          ================================== */}

          <motion.a
            href="#our-beginning"
            initial={{
              opacity: reduceMotion ? 1 : 0,
              y: reduceMotion ? 0 : 15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.8,
              delay: reduceMotion ? 0 : 1,
            }}
            className="
              group mx-auto mt-10
              inline-flex flex-col
              items-center gap-4
              md:mt-12
            "
          >
            <span
              className="
                flex h-14 w-14
                items-center justify-center
                rounded-full
                border border-gold/60
                text-gold
                transition-all duration-500
                group-hover:border-gold
                group-hover:bg-gold
                group-hover:text-dark
                md:h-16 md:w-16
              "
            >
              <ArrowDown
                size={22}
                strokeWidth={1.2}
                className="
                  transition-transform
                  duration-300
                  group-hover:translate-y-1
                "
              />
            </span>

            <span
              className="
                text-[9px]
                uppercase tracking-[0.25em]
                text-ivory/80
                transition-colors
                group-hover:text-gold
              "
            >
              Discover Our Story
            </span>
          </motion.a>
        </div>
      </Container>

      {/* ==================================
          BOTTOM EDITORIAL DETAILS
      ================================== */}

      <motion.div
        initial={{
          opacity: reduceMotion ? 1 : 0,
        }}
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: reduceMotion ? 0 : 1,
          delay: reduceMotion ? 0 : 1.2,
        }}
        className="
          absolute inset-x-0 bottom-0
        "
      >
        <Container>
          <div
            className="
              flex items-center
              justify-between gap-4
              border-t border-ivory/15
              py-6 md:py-8
            "
          >
            <div>
              <p
                className="
                  text-[9px]
                  uppercase tracking-[0.2em]
                  text-gold
                "
              >
                Terra & Trails
              </p>

              <p
                className="
                  mt-2 hidden
                  text-[10px]
                  uppercase tracking-widest
                  text-ivory/50 sm:block
                "
              >
                Established in Curiosity
              </p>
            </div>

            <div
              className="
                hidden items-center
                gap-3 md:flex
              "
            >
              <span className="h-px w-8 bg-gold/40" />

              <Compass
                size={23}
                strokeWidth={0.8}
                className="text-gold"
              />

              <span className="h-px w-8 bg-gold/40" />
            </div>

            <div className="text-right">
              <p
                className="
                  text-[9px]
                  uppercase tracking-[0.2em]
                  text-gold
                "
              >
                Our Story
              </p>

              <p
                className="
                  mt-2 hidden
                  text-[10px]
                  uppercase tracking-widest
                  text-ivory/50 sm:block
                "
              >
                Inspired by Nature
              </p>
            </div>
          </div>
        </Container>
      </motion.div>
    </section>
  );
}