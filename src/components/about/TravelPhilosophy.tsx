"use client";

import {
  useState,
  useRef,
} from "react";

import Image from "next/image";

import {
  ArrowUpRight,
  Compass,
  Plus,
  Minus,
  Quote,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";

import Container from "../ui/Container";

import {
  travelPhilosophies,
} from "../../data/story";

// ========================================
// MAIN COMPONENT
// ========================================

export default function TravelPhilosophy() {
  const sectionRef =
    useRef<HTMLElement>(null);

  const reduceMotion =
    useReducedMotion();

  const [activeIndex, setActiveIndex] =
    useState(0);

  const activePhilosophy =
    travelPhilosophies[activeIndex];

  const totalPhilosophies =
    travelPhilosophies.length;

  // ======================================
  // SCROLL ANIMATION
  // ======================================

  const { scrollYProgress } = useScroll({
    target: sectionRef,

    offset: [
      "start end",
      "end start",
    ],
  });

  const backgroundY = useTransform(
    scrollYProgress,

    [0, 1],

    [60, -60]
  );

  // ======================================
  // PHILOSOPHY NAVIGATION
  // ======================================

  function selectPhilosophy(index: number) {
    setActiveIndex(index);
  }

  function nextPhilosophy() {
    setActiveIndex(
      (previous) =>
        (previous + 1) %
        totalPhilosophies
    );
  }

  function previousPhilosophy() {
    setActiveIndex(
      (previous) =>
        (
          previous -
          1 +
          totalPhilosophies
        ) %
        totalPhilosophies
    );
  }

  return (
    <section
      ref={sectionRef}
      id="travel-philosophy"
      className="
        relative isolate
        overflow-hidden
        bg-ivory text-forest
        py-24 md:py-32 lg:py-40
      "
    >

      {/* ==================================
          BACKGROUND TYPOGRAPHY
      ================================== */}

      <motion.div
        aria-hidden="true"
        style={{
          y: reduceMotion
            ? 0
            : backgroundY,
        }}
        className="
          pointer-events-none
          absolute -right-20 top-10
          -z-10 select-none
          whitespace-nowrap
          font-serif
          text-[clamp(12rem,27vw,32rem)]
          leading-none
          text-forest/[0.025]
        "
      >
        Explore.
      </motion.div>

      <Container>

        {/* ==================================
            SECTION HEADER
        ================================== */}

        <div
          className="
            mb-16 flex flex-col
            justify-between gap-8
            lg:mb-24 lg:flex-row
            lg:items-end
          "
        >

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
            }}
            transition={{
              duration: reduceMotion
                ? 0
                : 0.9,
            }}
          >

            {/* Section Eyebrow */}

            <div
              className="
                mb-7 flex
                items-center gap-4
              "
            >

              <span
                className="
                  h-px w-10
                  bg-[#8c7046]
                "
              />

              <p
                className="
                  text-[10px]
                  uppercase
                  tracking-[0.25em]
                  text-[#8c7046]
                  md:text-xs
                "
              >
                03 — Our Travel Philosophy
              </p>

            </div>

            {/* Section Heading */}

            <h2
              className="
                font-serif
                text-[clamp(3.3rem,6.5vw,7.5rem)]
                leading-[0.9]
                tracking-tight
              "
            >

              Travel with purpose.

              <span
                className="
                  mt-3 block
                  italic
                  text-[#8c7046]
                "
              >
                Explore with curiosity.
              </span>

            </h2>

          </motion.div>

          {/* Header Description */}

          <motion.p
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 20,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: reduceMotion
                ? 0
                : 0.8,

              delay: reduceMotion
                ? 0
                : 0.2,
            }}
            className="
              max-w-sm
              font-serif
              text-xl italic
              leading-relaxed
              text-charcoal/65
              md:text-2xl
            "
          >
            Four beliefs that shape
            the way we see the world
            and the journeys we aspire
            to create.
          </motion.p>

        </div>

        {/* ==================================
            MAIN EDITORIAL LAYOUT
        ================================== */}

        <div
          className="
            grid items-start
            gap-12
            lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]
            lg:gap-16
            xl:gap-24
          "
        >

          {/* ==================================
              LEFT — DYNAMIC PHOTOGRAPHY
          ================================== */}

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
              amount: 0.1,
            }}
            transition={{
              duration: reduceMotion
                ? 0
                : 1,
            }}
            className="relative min-w-0"
          >

            {/* Main Image */}

            <div
              className="
                relative isolate
                aspect-[4/5]
                overflow-hidden
                bg-forest
                sm:aspect-[5/6]
                lg:aspect-[4/5]
              "
            >

              {/* Animated Image Transition */}

              <AnimatePresence
                initial={false}
                mode="sync"
              >

                <motion.div
                  key={activePhilosophy.id}
                  initial={{
                    opacity: 0,

                    scale: reduceMotion
                      ? 1
                      : 1.06,
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                  }}
                  transition={{
                    duration: reduceMotion
                      ? 0
                      : 0.85,

                    ease: "easeInOut",
                  }}
                  className="
                    absolute inset-0
                  "
                >

                  <Image
                    src={
                      activePhilosophy.image
                    }
                    alt={
                      activePhilosophy.imageAlt
                    }
                    fill
                    sizes="
                      (max-width: 1024px) 100vw,
                      50vw
                    "
                    className="object-cover"
                    style={{
                      objectPosition:
                        activePhilosophy.imagePosition,
                    }}
                  />

                </motion.div>

              </AnimatePresence>

              {/* Image Overlay */}

              <div
                className="
                  pointer-events-none
                  absolute inset-0
                  bg-gradient-to-t
                  from-black/80
                  via-black/5
                  to-black/30
                "
              />

              {/* Top Image Label */}

              <div
                className="
                  absolute inset-x-0
                  top-0 flex
                  items-center
                  justify-between
                  p-6 md:p-9
                "
              >

                <div
                  className="
                    flex items-center
                    gap-3
                  "
                >

                  <span
                    className="
                      h-px w-8
                      bg-gold
                    "
                  />

                  <p
                    className="
                      text-[9px]
                      uppercase
                      tracking-[0.2em]
                      text-ivory
                      md:text-[10px]
                    "
                  >
                    The Art of Exploration
                  </p>

                </div>

                <Compass
                  size={35}
                  strokeWidth={0.8}
                  className="text-gold"
                />

              </div>

              {/* Dynamic Image Caption */}

              <div
                className="
                  absolute inset-x-0
                  bottom-0
                  p-7 md:p-10
                "
              >

                <AnimatePresence mode="wait">

                  <motion.div
                    key={activePhilosophy.id}
                    initial={{
                      opacity: 0,

                      y: reduceMotion
                        ? 0
                        : 15,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    exit={{
                      opacity: 0,

                      y: reduceMotion
                        ? 0
                        : -10,
                    }}
                    transition={{
                      duration: reduceMotion
                        ? 0
                        : 0.35,
                    }}
                  >

                    <p
                      className="
                        mb-4
                        text-[10px]
                        uppercase
                        tracking-[0.25em]
                        text-gold
                      "
                    >
                      Philosophy{" "}
                      {activePhilosophy.number}
                    </p>

                    <h3
                      className="
                        max-w-lg
                        font-serif
                        text-[clamp(2.8rem,5vw,5.5rem)]
                        italic
                        leading-[0.95]
                        text-ivory
                      "
                    >
                      {
                        activePhilosophy.imageCaption
                      }
                      .
                    </h3>

                  </motion.div>

                </AnimatePresence>

              </div>

            </div>

            {/* ==================================
                IMAGE NAVIGATION
            ================================== */}

            <div
              className="
                flex items-center
                justify-between
                gap-5
                border-b
                border-forest/15
                py-5
              "
            >

              {/* Image Counter */}

              <div
                className="
                  flex items-center
                  gap-3
                "
              >

                <span
                  className="
                    font-serif
                    text-3xl
                    text-forest
                  "
                >
                  {String(
                    activeIndex + 1
                  ).padStart(2, "0")}
                </span>

                <span
                  className="
                    h-px w-8
                    bg-[#8c7046]/50
                  "
                />

                <span
                  className="
                    text-xs
                    text-charcoal/45
                  "
                >
                  {String(
                    totalPhilosophies
                  ).padStart(2, "0")}
                </span>

              </div>

              {/* Progress Indicators */}

              <div
                className="
                  hidden flex-1
                  items-center
                  justify-center
                  gap-2
                  sm:flex
                "
              >

                {travelPhilosophies.map(
                  (item, index) => (

                    <button
                      key={item.id}
                      type="button"
                      aria-label={
                        `Show ${item.title}`
                      }
                      aria-pressed={
                        activeIndex === index
                      }
                      onClick={() =>
                        selectPhilosophy(index)
                      }
                      className="
                        flex h-8 w-8
                        items-center
                        justify-center
                      "
                    >

                      <span
                        className={`
                          h-[2px]
                          w-full
                          transition-colors
                          duration-300

                          ${
                            activeIndex === index
                              ? "bg-[#8c7046]"
                              : "bg-forest/15"
                          }
                        `}
                      />

                    </button>

                  )
                )}

              </div>

              {/* Previous / Next Buttons */}

              <div
                className="
                  flex items-center
                  gap-2
                "
              >

                <button
                  type="button"
                  onClick={
                    previousPhilosophy
                  }
                  aria-label="Previous philosophy"
                  className="
                    flex h-11 w-11
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-forest/20
                    text-forest
                    transition-colors
                    hover:border-forest
                    hover:bg-forest
                    hover:text-ivory
                  "
                >

                  <ArrowLeft
                    size={18}
                    strokeWidth={1.4}
                  />

                </button>

                <button
                  type="button"
                  onClick={
                    nextPhilosophy
                  }
                  aria-label="Next philosophy"
                  className="
                    flex h-11 w-11
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-forest/20
                    text-forest
                    transition-colors
                    hover:border-forest
                    hover:bg-forest
                    hover:text-ivory
                  "
                >

                  <ArrowRight
                    size={18}
                    strokeWidth={1.4}
                  />

                </button>

              </div>

            </div>

          </motion.div>

          {/* ==================================
              RIGHT — PHILOSOPHY ACCORDION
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
              amount: 0.1,
            }}
            transition={{
              duration: reduceMotion
                ? 0
                : 0.9,

              delay: reduceMotion
                ? 0
                : 0.15,
            }}
            className="min-w-0 lg:pt-3"
          >

            <p
              className="
                mb-6
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-[#8c7046]
              "
            >
              What We Believe In
            </p>

            <div
              className="
                border-t
                border-forest/20
              "
            >

              {travelPhilosophies.map(
                (item, index) => {

                  const isActive =
                    activeIndex === index;

                  return (
                    <div
                      key={item.id}
                      className="
                        border-b
                        border-forest/20
                      "
                    >

                      {/* Accordion Heading */}

                      <h3>

                        <button
                          id={
                            `philosophy-button-${item.id}`
                          }
                          type="button"
                          aria-expanded={
                            isActive
                          }
                          aria-controls={
                            `philosophy-panel-${item.id}`
                          }
                          onClick={() =>
                            selectPhilosophy(index)
                          }
                          className="
                            group flex
                            w-full
                            items-center
                            gap-4
                            py-7
                            text-left
                            md:gap-6
                            md:py-8
                          "
                        >

                          {/* Number */}

                          <span
                            className={`
                              shrink-0
                              font-mono
                              text-[11px]
                              transition-colors

                              ${
                                isActive
                                  ? "text-[#8c7046]"
                                  : "text-charcoal/35"
                              }
                            `}
                          >
                            {item.number}
                          </span>

                          {/* Title */}

                          <span
                            className={`
                              flex-1
                              font-serif
                              text-[clamp(1.8rem,3vw,3rem)]
                              leading-tight
                              transition-colors

                              ${
                                isActive
                                  ? "text-forest"
                                  : "text-charcoal/65 group-hover:text-forest"
                              }
                            `}
                          >
                            {item.title}
                          </span>

                          {/* Toggle Icon */}

                          <span
                            className={`
                              flex h-10 w-10
                              shrink-0
                              items-center
                              justify-center
                              rounded-full
                              border
                              transition-colors
                              duration-300
                              md:h-12 md:w-12

                              ${
                                isActive
                                  ? "border-forest bg-forest text-gold"
                                  : "border-forest/20 text-forest group-hover:border-forest"
                              }
                            `}
                          >

                            {isActive ? (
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

                      {/* Accordion Content */}

                      <div
                        id={
                          `philosophy-panel-${item.id}`
                        }
                        role="region"
                        aria-labelledby={
                          `philosophy-button-${item.id}`
                        }
                        aria-hidden={
                          !isActive
                        }
                      >

                        <AnimatePresence
                          initial={false}
                        >

                          {isActive && (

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
                                duration:
                                  reduceMotion
                                    ? 0
                                    : 0.4,

                                ease: "easeInOut",
                              }}
                              className="
                                overflow-hidden
                              "
                            >

                              <div
                                className="
                                  pb-9
                                  pl-7
                                  pr-2
                                  md:pl-10
                                  md:pr-10
                                "
                              >

                                {/* Subtitle */}

                                <p
                                  className="
                                    mb-4
                                    text-[9px]
                                    uppercase
                                    tracking-[0.2em]
                                    text-[#8c7046]
                                  "
                                >
                                  {item.subtitle}
                                </p>

                                {/* Lead Description */}

                                <p
                                  className="
                                    font-serif
                                    text-2xl
                                    leading-snug
                                    text-forest
                                    md:text-3xl
                                  "
                                >
                                  {
                                    item.description
                                  }
                                </p>

                                {/* Detailed Description */}

                                <p
                                  className="
                                    mt-5
                                    text-sm
                                    leading-[1.9]
                                    text-charcoal/65
                                  "
                                >
                                  {item.detail}
                                </p>

                                {/* Philosophy Principles */}

                                <ul
                                  className="
                                    mt-6
                                    space-y-3
                                  "
                                >

                                  {item.principles.map(
                                    (principle) => (

                                      <li
                                        key={
                                          principle
                                        }
                                        className="
                                          flex
                                          items-center
                                          gap-3
                                          text-xs
                                          text-forest/75
                                        "
                                      >

                                        <ArrowUpRight
                                          size={14}
                                          strokeWidth={1.4}
                                          className="
                                            shrink-0
                                            text-[#8c7046]
                                          "
                                        />

                                        {principle}

                                      </li>

                                    )
                                  )}

                                </ul>

                              </div>

                            </motion.div>

                          )}

                        </AnimatePresence>

                      </div>

                    </div>
                  );
                }
              )}

            </div>

            {/* ==================================
                DYNAMIC PHILOSOPHY QUOTE
            ================================== */}

            <div
              className="
                mt-10
                border-l
                border-[#8c7046]/40
                pl-6
                md:pl-8
              "
            >

              <Quote
                size={25}
                strokeWidth={1}
                className="
                  mb-4
                  text-[#8c7046]
                "
              />

              <AnimatePresence mode="wait">

                <motion.blockquote
                  key={activePhilosophy.id}
                  initial={{
                    opacity: 0,

                    y: reduceMotion
                      ? 0
                      : 10,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,

                    y: reduceMotion
                      ? 0
                      : -10,
                  }}
                  transition={{
                    duration: reduceMotion
                      ? 0
                      : 0.3,
                  }}
                  className="
                    font-serif
                    text-2xl
                    italic
                    leading-snug
                    text-[#8c7046]
                    md:text-3xl
                  "
                >

                  &ldquo;
                  {activePhilosophy.quote}
                  &rdquo;

                </motion.blockquote>

              </AnimatePresence>

            </div>

          </motion.div>

        </div>

      
       

        {/* ==================================
            SECTION EDITORIAL FOOTER
        ================================== */}

       

      </Container>

    </section>
  );
}