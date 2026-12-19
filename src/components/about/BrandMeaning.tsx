"use client";

import { useRef } from "react";

import Image from "next/image";

import {
  Compass,
  Globe2,
  Mountain,
} from "lucide-react";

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

// ========================================
// BRAND MEANING DATA
// ========================================

const brandMeanings = [
  {
    id: "terra",

    number: "01",

    title: "Terra.",

    subtitle: "The Earth",

    origin: "Latin — Terra",

    image: storyImages.meaning.terra,

    alt: "Untouched natural wilderness",

    icon: Globe2,

    position: "center",

    description:
      "A connection to the landscapes, cultures and natural wonders that make our world extraordinary.",

    detail:
      "From ancient forests and remote mountains to vast oceans and untouched wilderness, Terra represents the world that inspires every journey.",

    keywords: [
      "Nature",
      "Connection",
      "Discovery",
    ],
  },

  {
    id: "trails",

    number: "02",

    title: "Trails.",

    subtitle: "The Journey",

    origin: "English — Trails",

    image: storyImages.meaning.trails,

    alt: "Remote mountain landscape",

    icon: Mountain,

    position: "center",

    description:
      "The paths we choose, the discoveries we make and the experiences that change our perspective.",

    detail:
      "Trails represents the spirit of exploration — the desire to venture beyond the familiar, embrace the unexpected and experience the world differently.",

    keywords: [
      "Exploration",
      "Curiosity",
      "Experience",
    ],
  },
];

// ========================================
// BRAND PANEL PROPERTIES
// ========================================

interface BrandPanelProps {
  item: (typeof brandMeanings)[number];

  index: number;
}

// ========================================
// INDIVIDUAL BRAND PANEL
// ========================================

function BrandPanel({
  item,
  index,
}: BrandPanelProps) {
  const panelRef =
    useRef<HTMLDivElement>(null);

  const reduceMotion =
    useReducedMotion();

  const Icon = item.icon;

  const { scrollYProgress } = useScroll({
    target: panelRef,

    offset: [
      "start end",
      "end start",
    ],
  });

  // Independent image parallax

  const imageY = useTransform(
    scrollYProgress,

    [0, 1],

    index === 0
      ? [-35, 35]
      : [35, -35]
  );

  return (
    <motion.div
      ref={panelRef}
      initial={
        reduceMotion
          ? false
          : {
              opacity: 0,
              y: 45,
            }
      }
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.12,
      }}
      transition={{
        duration: reduceMotion
          ? 0
          : 1,

        delay: reduceMotion
          ? 0
          : index * 0.18,

        ease: "easeOut",
      }}
      className="group relative min-w-0"
    >

      {/* ==================================
          IMMERSIVE PHOTOGRAPHIC PANEL
      ================================== */}

      <div
        className="
          relative isolate
          aspect-[4/5]
          overflow-hidden
          bg-dark
          sm:aspect-[5/6]
          lg:aspect-[4/5]
        "
      >

        {/* Parallax Image Wrapper */}

        <motion.div
          style={{
            y: reduceMotion
              ? 0
              : imageY,
          }}
          className="
            absolute
            -inset-y-12
            inset-x-0
          "
        >

          <Image
            src={item.image}
            alt={item.alt}
            fill
            sizes="
              (max-width: 768px) 100vw,
              50vw
            "
            className="
              object-cover
              transition-transform
              duration-[1200ms]
              ease-out
              group-hover:scale-105
              motion-reduce:transform-none
            "
            style={{
              objectPosition:
                item.position,
            }}
          />

        </motion.div>

        {/* Dark Gradient Overlay */}

        <div
          className="
            absolute inset-0
            bg-gradient-to-t
            from-black/85
            via-black/15
            to-black/30
          "
        />

        {/* Additional Bottom Contrast */}

        <div
          className="
            absolute inset-x-0
            bottom-0 h-1/2
            bg-gradient-to-t
            from-[#101412]/50
            to-transparent
          "
        />

        {/* ==================================
            TOP PANEL INFORMATION
        ================================== */}

        <div
          className="
            absolute inset-x-0 top-0
            flex items-start
            justify-between
            p-6 md:p-9
          "
        >

          <div
            className="
              flex items-center gap-3
            "
          >

            <span
              className="
                h-px w-7 bg-gold
              "
            />

            <span
              className="
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-ivory/80
              "
            >
              Chapter {item.number}
            </span>

          </div>

          <div
            className="
              flex h-12 w-12
              items-center
              justify-center
              rounded-full
              border border-white/30
              bg-black/10
              backdrop-blur-sm
              md:h-14 md:w-14
            "
          >

            <Icon
              size={25}
              strokeWidth={1}
              className="text-ivory"
            />

          </div>

        </div>

        {/* ==================================
            LARGE BRAND TYPOGRAPHY
        ================================== */}

        <div
          className="
            absolute inset-x-0 bottom-0
            p-7 md:p-10 lg:p-12
          "
        >

          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 25,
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

              delay: reduceMotion
                ? 0
                : 0.2,
            }}
          >

            <p
              className="
                mb-3
                text-[9px]
                uppercase
                tracking-[0.25em]
                text-gold
                md:text-[10px]
              "
            >
              {item.origin}
            </p>

            <h3
              className="
                font-serif
                text-[clamp(5rem,10vw,11rem)]
                leading-[0.8]
                tracking-[-0.04em]
                text-ivory
              "
            >
              {item.title}
            </h3>

            <div
              className="
                mt-5 flex
                items-center gap-4
              "
            >

              <span
                className="
                  h-px w-10
                  bg-gold/70
                "
              />

              <p
                className="
                  font-serif
                  text-2xl italic
                  text-gold
                  md:text-4xl
                "
              >
                {item.subtitle}
              </p>

            </div>

          </motion.div>

        </div>

      </div>

      {/* ==================================
          PANEL DESCRIPTION
      ================================== */}

      <div
        className="
          px-1 pt-8
          md:px-2 md:pt-10
        "
      >

        <p
          className="
            max-w-xl
            font-serif
            text-2xl
            leading-snug
            text-ivory
            md:text-3xl
          "
        >
          {item.description}
        </p>

        <p
          className="
            mt-5 max-w-xl
            text-sm
            leading-[1.9]
            text-ivory/55
            md:text-base
          "
        >
          {item.detail}
        </p>

        {/* Brand Keywords */}

        <div
          className="
            mt-7 flex flex-wrap
            items-center gap-2
            md:gap-3
          "
        >

          {item.keywords.map(
            (keyword) => (

              <span
                key={keyword}
                className="
                  border
                  border-gold/25
                  px-4 py-2
                  text-[9px]
                  uppercase
                  tracking-[0.15em]
                  text-gold
                "
              >
                {keyword}
              </span>

            )
          )}

        </div>

      </div>

    </motion.div>
  );
}

// ========================================
// MAIN BRAND MEANING SECTION
// ========================================

export default function BrandMeaning() {
  const reduceMotion =
    useReducedMotion();

  return (
    <section
      id="brand-meaning"
      className="
        relative isolate
        overflow-hidden
        bg-forest text-ivory
        py-24 md:py-32 lg:py-40
      "
    >

      {/* ==================================
          SUBTLE BACKGROUND DECORATION
      ================================== */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute inset-0
          -z-10
        "
        style={{
          backgroundImage: `
            radial-gradient(
              ellipse at top center,
              rgba(197,165,116,0.06),
              transparent 65%
            )
          `,
        }}
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -right-40 -top-40
          -z-10
          h-[600px] w-[600px]
          rounded-full
          border border-gold/[0.035]
        "
      />

      <Container>

        {/* ==================================
            SECTION HEADER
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
          }}
          transition={{
            duration: reduceMotion
              ? 0
              : 0.9,
          }}
          className="
            mx-auto mb-16
            max-w-5xl text-center
            md:mb-24
          "
        >

          {/* Eyebrow */}

          <div
            className="
              mb-8 flex
              items-center
              justify-center gap-4
            "
          >

            <span
              className="
                hidden h-px w-10
                bg-gold/50
                sm:block
              "
            />

            <p
              className="
                text-[10px]
                uppercase
                tracking-[0.25em]
                text-gold
                md:text-xs
              "
            >
              02 — The Meaning Behind Our Name
            </p>

            <span
              className="
                hidden h-px w-10
                bg-gold/50
                sm:block
              "
            />

          </div>

          {/* Main Heading */}

          <h2
            className="
              font-serif
              text-[clamp(3.5rem,7vw,8rem)]
              leading-[0.9]
              tracking-tight
            "
          >

            Two words.

            <span
              className="
                mt-3 block
                italic text-gold
              "
            >
              One philosophy.
            </span>

          </h2>

          <p
            className="
              mx-auto mt-8
              max-w-2xl
              text-sm leading-relaxed
              text-ivory/60
              md:text-base
            "
          >
            Our name reflects the two things
            that define the way we see travel:
            the extraordinary world around us
            and the journeys that bring us
            closer to it.
          </p>

        </motion.div>

        {/* ==================================
            TWO IMMERSIVE BRAND PANELS
        ================================== */}

        <div
          className="
            relative grid
            gap-14
            md:grid-cols-2
            md:gap-6
            lg:gap-10
          "
        >

          {brandMeanings.map(
            (item, index) => (

              <BrandPanel
                key={item.id}
                item={item}
                index={index}
              />

            )
          )}

          {/* Central Ampersand */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none
              absolute left-1/2
              top-[28%] z-20
              hidden
              h-24 w-24
              -translate-x-1/2
              items-center
              justify-center
              rounded-full
              border border-gold/40
              bg-forest
              font-serif
              text-6xl italic
              text-gold
              shadow-2xl
              md:flex
              lg:h-28 lg:w-28
              lg:text-7xl
            "
          >
            &
          </div>

        </div>

        {/* ==================================
            CLOSING BRAND STATEMENT
        ================================== */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : {
                  opacity: 0,
                  y: 25,
                }
          }
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: reduceMotion
              ? 0
              : 0.9,
          }}
          className="
            mt-20 border-t
            border-gold/20
            pt-16 text-center
            md:mt-28 md:pt-20
          "
        >

          {/* Brand Compass */}

          <div
            className="
              relative mx-auto
              mb-8 flex
              h-20 w-20
              items-center
              justify-center
              rounded-full
              border border-gold/25
            "
          >

            <div
              aria-hidden="true"
              className="
                absolute inset-2
                rounded-full
                border border-gold/15
              "
            />

            <Compass
              size={45}
              strokeWidth={0.8}
              className="text-gold"
            />

          </div>

          <p
            className="
              mb-6
              text-[10px]
              uppercase
              tracking-[0.3em]
              text-gold
            "
          >
            The Spirit of Terra & Trails
          </p>

          <h3
            className="
              font-serif
              text-[clamp(2.8rem,5vw,5.5rem)]
              leading-[1.05]
              tracking-tight
            "
          >

            The world is our inspiration.

            <span
              className="
                mt-2 block
                italic text-gold
              "
            >
              The journey is our purpose.
            </span>

          </h3>

          <p
            className="
              mx-auto mt-7
              max-w-xl
              text-sm leading-relaxed
              text-ivory/50
            "
          >
            Rooted in nature. Driven by
            curiosity. Inspired by everything
            that lies beyond the familiar.
          </p>

        </motion.div>

        {/* ==================================
            SECTION EDITORIAL FOOTER
        ================================== */}

        <div
          className="
            mt-16 flex flex-wrap
            items-center
            justify-between
            gap-4
            border-t border-gold/15
            pt-6 md:mt-24
          "
        >

          <p
            className="
              text-[9px]
              uppercase
              tracking-[0.2em]
              text-gold/70
            "
          >
            02 / The Meaning Behind Our Name
          </p>

          <p
            className="
              font-serif
              text-lg italic
              text-ivory/45
            "
          >
            Terra. Trails. Together.
          </p>

        </div>

      </Container>

    </section>
  );
}