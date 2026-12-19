"use client";

import { useRef } from "react";
import Image from "next/image";

import { Compass } from "lucide-react";

import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

import Container from "../ui/Container";

import {
  storyImages,
} from "../../config/story-images";

export default function OurBeginning() {
  const sectionRef = useRef<HTMLElement>(null);

  const reduceMotion = useReducedMotion();

  // ========================================
  // SCROLL-BASED PARALLAX
  // ========================================

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const primaryImageY = useTransform(
    scrollYProgress,
    [0, 1],
    [0, -45]
  );

  const secondaryImageY = useTransform(
    scrollYProgress,
    [0, 1],
    [35, -65]
  );

  return (
    <section
      ref={sectionRef}
      id="our-beginning"
      className="
        relative isolate overflow-hidden
        bg-ivory text-forest
        py-20 md:py-28 lg:py-36
      "
    >

      {/* ==================================
          SUBTLE BACKGROUND TYPOGRAPHY
      ================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-16 top-10
          -z-10 select-none
          font-serif
          text-[clamp(10rem,25vw,30rem)]
          leading-none
          tracking-tighter
          text-forest/[0.025]
        "
      >
        Terra
      </div>

      <Container>

        <div
          className="
            grid items-center
            gap-16
            lg:grid-cols-[1.05fr_0.95fr]
            lg:gap-20
            xl:gap-28
          "
        >

          {/* ==================================
              LEFT — EDITORIAL PHOTOGRAPHY
          ================================== */}

          <div
            className="
              relative
              mx-auto w-full max-w-[680px]
              pb-20 pr-8
              sm:pb-24 sm:pr-16
              lg:mx-0 lg:pb-28
            "
          >

            {/* Main Photograph */}

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 35,
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.15,
              }}
              transition={{
                duration: reduceMotion ? 0 : 1,
                ease: "easeOut",
              }}
            >

              <motion.div
                style={{
                  y: reduceMotion
                    ? 0
                    : primaryImageY,
                }}
                className="
                  relative aspect-[4/5]
                  overflow-hidden
                  bg-stone
                "
              >

                <motion.div
                  initial={{
                    scale: reduceMotion
                      ? 1
                      : 1.12,
                  }}
                  whileInView={{
                    scale: 1,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: reduceMotion
                      ? 0
                      : 1.8,
                    ease: "easeOut",
                  }}
                  className="absolute inset-0"
                >

                  <Image
                    src={
                      storyImages.beginning.main
                    }
                    alt="Travellers exploring a mountain trail"
                    fill
                    sizes="
                      (max-width: 768px) 90vw,
                      (max-width: 1024px) 70vw,
                      45vw
                    "
                    className="object-cover"
                  />

                </motion.div>

                {/* Soft Image Overlay */}

                <div
                  className="
                    absolute inset-0
                    bg-gradient-to-t
                    from-black/35
                    via-transparent
                    to-transparent
                  "
                />

                {/* Image Editorial Label */}

                <div
                  className="
                    absolute bottom-6 left-6
                    text-ivory
                    md:bottom-8 md:left-8
                  "
                >

                  <p
                    className="
                      text-[9px]
                      uppercase
                      tracking-[0.25em]
                      text-ivory/75
                    "
                  >
                    Beyond the familiar
                  </p>

                  <p
                    className="
                      mt-2 font-serif
                      text-2xl italic
                      md:text-3xl
                    "
                  >
                    Into the extraordinary.
                  </p>

                </div>

              </motion.div>

            </motion.div>

            {/* ==================================
                SECONDARY OVERLAPPING IMAGE
            ================================== */}

            <motion.div
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      x: 30,
                    }
              }
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2,
              }}
              transition={{
                duration: reduceMotion ? 0 : 1,
                delay: reduceMotion ? 0 : 0.25,
              }}
              className="
                absolute bottom-0 right-0
                z-10 w-[48%]
                sm:w-[46%]
              "
            >

              <motion.div
                style={{
                  y: reduceMotion
                    ? 0
                    : secondaryImageY,
                }}
                className="
                  bg-ivory p-2
                  shadow-[0_15px_45px_rgba(20,46,41,0.15)]
                  sm:p-3
                "
              >

                <div
                  className="
                    relative aspect-[4/3]
                    overflow-hidden
                    bg-stone
                  "
                >

                  <Image
                    src={
                      storyImages.beginning
                        .secondary
                    }
                    alt="A scenic journey through the wilderness"
                    fill
                    sizes="
                      (max-width: 768px) 45vw,
                      25vw
                    "
                    className="
                      object-cover
                      transition-transform
                      duration-700
                      hover:scale-105
                    "
                  />

                </div>

                <p
                  className="
                    px-1 pb-1 pt-3
                    text-[8px]
                    uppercase
                    tracking-[0.18em]
                    text-[#947649]
                    sm:text-[9px]
                  "
                >
                  The beauty of the unknown
                </p>

              </motion.div>

            </motion.div>

            {/* Decorative Image Number */}

            <div
              aria-hidden="true"
              className="
                absolute bottom-2 left-0
                select-none font-serif
                text-7xl leading-none
                text-forest/10
                sm:text-8xl
              "
            >
              01.
            </div>

          </div>

          {/* ==================================
              RIGHT — BRAND STORY
          ================================== */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 30,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.15,
            }}
            transition={{
              duration: reduceMotion ? 0 : 0.9,
              delay: reduceMotion ? 0 : 0.15,
            }}
            className="relative"
          >

            {/* Eyebrow */}

            <div
              className="
                mb-7 flex items-center
                gap-4 md:mb-9
              "
            >

              <span
                className="
                  h-px w-10
                  bg-[#947649]
                "
              />

              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.25em]
                  text-[#947649]
                "
              >
                01 — Where It All Begins
              </p>

            </div>

            {/* Main Heading */}

            <h2
              className="
                font-serif
                text-[clamp(3.5rem,5.5vw,6rem)]
                leading-[0.95]
                tracking-tight
              "
            >

              It started with

              <span
                className="
                  mt-3 block
                  italic text-[#947649]
                "
              >
                a simple question.
              </span>

            </h2>

            {/* Introductory Question */}

            <p
              className="
                mt-9 max-w-xl
                font-serif
                text-2xl leading-snug
                text-forest
                md:text-3xl
              "
            >
              What if travel could be more than
              simply visiting somewhere new?
            </p>

            {/* Story Paragraphs */}

            <div
              className="
                mt-7 space-y-5
                text-sm leading-[1.95]
                text-charcoal/70
                md:text-base
              "
            >

              <p>
                The world is filled with
                extraordinary places, but the
                true beauty of travel lies
                in the moments between them.
                The unexpected encounters,
                unfamiliar landscapes and
                quiet discoveries that stay
                with us long after we return.
              </p>

              <p>
                Terra & Trails is built around
                a simple belief — that every
                journey should inspire curiosity,
                create meaningful connections
                and leave us with a deeper
                appreciation of the world
                around us.
              </p>

              <p>
                From remote wilderness and
                ancient cultures to secluded
                retreats and breathtaking
                natural landscapes, we imagine
                travel as an opportunity to
                experience life beyond the
                familiar.
              </p>

            </div>

            {/* ==================================
                BRAND PHILOSOPHY QUOTE
            ================================== */}

            <motion.blockquote
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      x: 15,
                    }
              }
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.8,
              }}
              className="
                mt-10
                border-l-2 border-[#947649]
                py-2 pl-6
                md:mt-12 md:pl-8
              "
            >

              <p
                className="
                  font-serif
                  text-3xl italic
                  leading-tight
                  text-[#947649]
                  md:text-4xl
                "
              >
                Travel deeper.
                <br />
                Experience more.
              </p>

            </motion.blockquote>

            {/* ==================================
                BRAND SIGNATURE
            ================================== */}

            <div
              className="
                mt-10 flex
                items-center gap-4
              "
            >

              <div
                className="
                  flex h-14 w-14
                  shrink-0 items-center
                  justify-center rounded-full
                  border border-[#947649]/35
                "
              >

                <Compass
                  size={30}
                  strokeWidth={0.9}
                  className="text-[#947649]"
                />

              </div>

              <div>

                <p
                  className="
                    font-serif text-xl
                    tracking-wide
                    text-forest
                  "
                >
                  Terra & Trails
                </p>

                <p
                  className="
                    mt-1 text-[9px]
                    uppercase
                    tracking-[0.2em]
                    text-[#947649]
                  "
                >
                  The Spirit of Exploration
                </p>

              </div>

            </div>

          </motion.div>

        </div>

        {/* ==================================
            SECTION BOTTOM EDITORIAL DETAILS
        ================================== */}

        <div
          className="
            mt-20 flex flex-wrap
            items-center justify-between
            gap-4 border-t
            border-forest/15
            pt-7 lg:mt-28
          "
        >

          <p
            className="
              text-[10px]
              uppercase
              tracking-[0.2em]
              text-[#947649]
            "
          >
            01 / Our Beginning
          </p>

          <p
            className="
              font-serif text-lg
              italic text-forest/60
              md:text-xl
            "
          >
            Curiosity is where every journey begins.
          </p>

        </div>

      </Container>

    </section>
  );
}