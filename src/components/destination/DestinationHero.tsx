"use client";

import Image from "next/image";
import Link from "next/link";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowDown,
  ChevronRight,
  Compass,
} from "lucide-react";

import { images } from "../../config/images";

import Container from "../ui/Container";

export default function DestinationHero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      className="
        relative isolate flex
        min-h-[620px]
        items-center justify-center
        overflow-hidden
        bg-dark text-ivory
        md:min-h-[85svh]
      "
    >
      {/* Cinematic Background Image */}

      <motion.div
        initial={{ scale: 1 }}
        animate={{
          scale: reduceMotion ? 1 : 1.08,
        }}
        transition={{
          duration: reduceMotion ? 0 : 18,
          ease: "linear",
        }}
        className="absolute inset-0 -z-30"
      >
        <Image
          src={images.destinationPages.hero}
          alt="Extraordinary wilderness landscape"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Dark Overlay */}

      <div
        className="
          absolute inset-0 -z-20
          bg-black/30
        "
      />

      {/* Gradient Overlay */}

      <div
        className="
          absolute inset-0 -z-10
          bg-linear-to-b
          from-black/55
          via-transparent
          to-black/70
        "
      />

      {/* Main Hero Content */}

      <Container className="relative pb-28 pt-36">
        <div className="mx-auto max-w-5xl text-center">

          {/* Compass Icon */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: -15 }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
          >
            <Compass
              size={42}
              strokeWidth={1}
              className="mx-auto mb-8 text-gold"
            />
          </motion.div>

          {/* Eyebrow Text */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 15 }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: reduceMotion ? 0 : 0.15,
            }}
            className="mb-7 flex items-center justify-center gap-4"
          >
            <span className="h-px w-6 bg-gold md:w-10" />

            <p
              className="
                text-[10px] font-medium
                uppercase tracking-[0.25em]
                text-gold md:text-xs
              "
            >
              Discover a world less travelled
            </p>

            <span className="h-px w-6 bg-gold md:w-10" />
          </motion.div>

          {/* Main Heading */}

          <motion.h1
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 35 }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
              delay: reduceMotion ? 0 : 0.3,
              ease: "easeOut",
            }}
            className="
              font-serif
              text-[clamp(3.8rem,9vw,9rem)]
              leading-[0.88]
              tracking-[-0.035em]
              text-ivory
            "
          >
            <span className="block">
              The world.
            </span>

            <span className="mt-3 block italic">
              Without limits.
            </span>
          </motion.h1>

          {/* Description */}

          <motion.p
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
              delay: reduceMotion ? 0 : 0.5,
            }}
            className="
              mx-auto mt-8 max-w-2xl
              font-serif text-xl italic
              leading-relaxed
              text-ivory/90
              md:text-2xl
            "
          >
            Remarkable places. Unforgettable encounters.
            A lifetime of discovery. Find the destination
            that speaks to your sense of adventure.
          </motion.p>

          {/* Scroll Down Button */}

          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0 }
            }
            animate={{ opacity: 1 }}
            transition={{
              duration: 0.8,
              delay: reduceMotion ? 0 : 0.7,
            }}
            className="mt-10"
          >
            <a
              href="#explore-destinations"
              aria-label="Explore destinations"
              className="
                group mx-auto flex
                h-14 w-14
                items-center justify-center
                rounded-full
                border border-white/50
                text-ivory
                backdrop-blur-sm
                transition-all duration-300
                hover:border-gold
                hover:bg-gold
                hover:text-dark
              "
            >
              <motion.span
                animate={
                  reduceMotion
                    ? { y: 0 }
                    : { y: [0, 5, 0] }
                }
                transition={{
                  duration: 1.8,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }}
              >
                <ArrowDown
                  size={23}
                  strokeWidth={1.4}
                />
              </motion.span>
            </a>

            <p
              className="
                mt-4 text-[10px]
                uppercase tracking-[0.25em]
                text-ivory/65
              "
            >
              Explore Destinations
            </p>
          </motion.div>
        </div>
      </Container>

      {/* Left Decorative Text */}

      <div
        className="
          absolute bottom-28 left-8
          hidden lg:block
        "
      >
        <p
          className="
            text-[10px] uppercase
            tracking-[0.3em]
            text-ivory/60
            [writing-mode:vertical-rl]
            rotate-180
          "
        >
          The world is waiting
        </p>
      </div>

      {/* Breadcrumb Navigation */}

      <div className="absolute inset-x-0 bottom-0">
        <Container>
          <div
            className="
              flex items-center
              justify-between gap-4
              border-t border-white/20
              py-6
            "
          >
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-3 text-xs"
            >
              <Link
                href="/"
                className="
                  text-ivory/65
                  transition-colors
                  hover:text-gold
                "
              >
                Home
              </Link>

              <ChevronRight
                size={14}
                strokeWidth={1.5}
                className="text-gold"
              />

              <span
                aria-current="page"
                className="text-ivory"
              >
                Destinations
              </span>
            </nav>

            <p
              className="
                hidden text-[10px]
                uppercase tracking-[0.2em]
                text-ivory/60 sm:block
              "
            >
              Extraordinary places. Endless possibilities.
            </p>
          </div>
        </Container>
      </div>
    </section>
  );
}