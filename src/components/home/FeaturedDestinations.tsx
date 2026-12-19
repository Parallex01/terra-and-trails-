"use client";

import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import {
  motion,
  useReducedMotion,
} from "motion/react";

import { featuredDestinations } from "../../data/destinations";

import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";

export default function FeaturedDestinations() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="destinations"
      className="relative overflow-hidden bg-ivory py-20 md:py-28 lg:py-32"
    >
      <Container>
        {/* Section Heading */}

        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, y: 25 }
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
            duration: reduceMotion ? 0 : 0.8,
          }}
        >
          <SectionHeading
            eyebrow="The World Awaits"
            title="Extraordinary places."
            italicTitle="Endless possibilities."
            description="From untamed wilderness to secluded island escapes, discover remarkable destinations that awaken your curiosity and inspire your next journey."
            align="center"
          />
        </motion.div>

        {/* Destination Cards */}

        <div
          className="
            mt-12 grid grid-cols-1
            gap-5
            sm:grid-cols-2
            lg:mt-16 lg:grid-cols-4
            lg:gap-4
            xl:gap-5
          "
        >
          {featuredDestinations.map(
            (destination, index) => (
              <motion.article
                key={destination.id}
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
                  duration: reduceMotion ? 0 : 0.8,
                  delay: reduceMotion
                    ? 0
                    : index * 0.12,
                  ease: "easeOut",
                }}
                className="group relative"
              >
                <Link
                 href="/destinations/#explore-destinations"
                  className="
                    relative isolate block
                    h-[460px]
                    overflow-hidden
                    bg-forest text-ivory
                    lg:h-[480px]
                    xl:h-[520px]
                  "
                >
                  {/* Background Image */}

                  <Image
                    src={destination.image}
                    alt={`${destination.name} travel destination`}
                    fill
                    sizes="
                      (max-width: 640px) 100vw,
                      (max-width: 1024px) 50vw,
                      25vw
                    "
                    className="
                      -z-30 object-cover
                      transition-transform
                      duration-[1200ms]
                      ease-out
                      motion-safe:group-hover:scale-110
                    "
                    style={{
                      objectPosition:
                        destination.position,
                    }}
                  />

                  {/* Gradient Overlay */}

                  <div
                    className="
                      absolute inset-0 -z-20
                      bg-linear-to-t
                      from-black/90
                      via-black/15
                      to-black/10
                    "
                  />

                  <div
                    className="
                      absolute inset-0 -z-10
                      bg-black/10
                      transition-colors duration-500
                      group-hover:bg-black/25
                    "
                  />

                  {/* Card Number */}

                  <div className="absolute left-6 top-6">
                    <span
                      className="
                        text-xs font-medium
                        tracking-[0.2em]
                        text-white/80
                      "
                    >
                      {String(index + 1).padStart(
                        2,
                        "0"
                      )}
                    </span>
                  </div>

                  {/* Explore Arrow */}

                  <div
                    className="
                      absolute right-5 top-5
                      flex h-11 w-11
                      items-center justify-center
                      rounded-full
                      border border-white/50
                      text-white
                      backdrop-blur-sm
                      transition-all duration-500
                      group-hover:rotate-12
                      group-hover:border-gold
                      group-hover:bg-gold
                      group-hover:text-dark
                    "
                  >
                    <ArrowUpRight
                      size={20}
                      strokeWidth={1.4}
                    />
                  </div>

                  {/* Destination Content */}

                  <div
                    className="
                      absolute inset-x-0 bottom-0
                      p-6 xl:p-7
                    "
                  >
                    <p
                      className="
                        mb-3 text-[10px]
                        font-medium uppercase
                        tracking-[0.2em]
                        text-gold
                      "
                    >
                      {destination.subtitle}
                    </p>

                    <h3
                      className="
                        font-serif text-4xl
                        leading-none text-ivory
                        xl:text-5xl
                      "
                    >
                      {destination.name}
                    </h3>

                    <p
                      className="
                        mt-4 text-sm leading-6
                        text-ivory/75
                      "
                    >
                      {destination.description}
                    </p>

                    {/* Expandable Hover Content */}

                    <div
                      className="
                        grid grid-rows-[0fr]
                        opacity-0
                        transition-all duration-500
                        group-hover:grid-rows-[1fr]
                        group-hover:opacity-100
                        group-focus-within:grid-rows-[1fr]
                        group-focus-within:opacity-100
                      "
                    >
                      <div className="overflow-hidden">
                        <div
                          className="
                            mt-5 border-t
                            border-white/25 pt-5
                          "
                        >
                          <p
                            className="
                              text-[10px]
                              uppercase tracking-wider
                              text-gold
                            "
                          >
                            {destination.highlights}
                          </p>

                          <div
                            className="
                              mt-4 flex
                              items-center gap-3
                              text-xs font-medium
                              text-ivory
                            "
                          >
                            Explore Destination

                            <ArrowRight
                              size={16}
                              strokeWidth={1.4}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.article>
            )
          )}
        </div>

        {/* Bottom CTA */}

        <motion.div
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
            duration: reduceMotion ? 0 : 0.7,
          }}
          className="mt-12 text-center md:mt-16"
        >
          <p
            className="
              mb-6 font-serif
              text-xl italic
              text-charcoal/70
              md:text-2xl
            "
          >
            Somewhere extraordinary is waiting for you.
          </p>

          <Link
            href="/destinations"
            className="
              group inline-flex
              items-center justify-center gap-5
              border border-forest
              px-8 py-4
              text-xs font-semibold
              uppercase tracking-[0.15em]
              text-forest
              transition-all duration-300
              hover:bg-forest hover:text-ivory
            "
          >
            Explore All Destinations

            <ArrowUpRight
              size={18}
              strokeWidth={1.4}
              className="
                transition-transform duration-300
                group-hover:-translate-y-1
                group-hover:translate-x-1
              "
            />
          </Link>
        </motion.div>
      </Container>
    </section>
  );
}