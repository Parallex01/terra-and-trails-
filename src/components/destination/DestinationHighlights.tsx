"use client";

import { useState } from "react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowUpRight,
  Minus,
  Compass,
} from "lucide-react";

import Container from "../ui/Container";

import type {
  Destination,
} from "../../types/destination";

interface DestinationHighlightsProps {
  destination: Destination;
}

export default function DestinationHighlights({
  destination,
}: DestinationHighlightsProps) {
  const [activeIndex, setActiveIndex] =
    useState<number | null>(null);

  const reduceMotion = useReducedMotion();

  function toggleHighlight(index: number) {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  }

  return (
    <section
      id="destination-highlights"
      className="section-padding bg-forest text-ivory"
    >
      <Container>

        {/* Section Heading */}

        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <div>

            <div className="mb-6 flex items-center gap-4">

              <span className="h-px w-10 bg-gold/60" />

              <p className="text-xs uppercase tracking-[0.25em] text-gold">
                Extraordinary Experiences
              </p>

            </div>

            <h2 className="font-serif text-[clamp(3.5rem,6vw,6rem)] leading-none">

              Places worth

              <span className="block italic">
                discovering.
              </span>

            </h2>

          </div>

          <p className="max-w-sm font-serif text-xl italic leading-relaxed text-ivory/60">

            Explore the remarkable places and
            experiences that make {destination.name} an
            extraordinary destination.

          </p>

        </div>

        {/* Interactive Highlights */}

        <div className="grid items-start gap-5 lg:grid-cols-2">

          {destination.highlights.map(
            (highlight, index) => {
              const isActive = activeIndex === index;

              const panelId =
                `highlight-${destination.slug}-${index}`;

              return (

                <div
                  key={highlight}
                  className={`overflow-hidden border transition-colors duration-300 ${
                    isActive
                      ? "border-gold/70 bg-[#10251f]"
                      : "border-ivory/15 hover:border-gold/50"
                  }`}
                >

                  {/* Clickable Card */}

                  <button
                    type="button"
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => toggleHighlight(index)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-5 p-6 text-left md:p-8"
                  >

                    <div className="flex items-center gap-5">

                      <span className="font-mono text-xs text-gold">

                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}

                      </span>

                      <h3 className="font-serif text-2xl transition-colors duration-300 group-hover:text-gold md:text-3xl">

                        {highlight}

                      </h3>

                    </div>

                    <motion.div
                      animate={{
                        rotate: isActive ? 180 : 0,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.3,
                      }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors group-hover:bg-gold group-hover:text-dark"
                    >

                      {isActive ? (
                        <Minus size={18} strokeWidth={1.5} />
                      ) : (
                        <ArrowUpRight
                          size={18}
                          strokeWidth={1.5}
                        />
                      )}

                    </motion.div>

                  </button>

                  {/* Expandable Content */}

                  <div id={panelId}>

                    <AnimatePresence initial={false}>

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
                            duration: reduceMotion ? 0 : 0.4,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="overflow-hidden"
                        >

                          <div className="px-6 pb-8 md:px-8">

                            <div className="border-t border-gold/20 pt-7">

                              <div className="mb-5 flex items-center gap-3">

                                <Compass
                                  size={18}
                                  strokeWidth={1.2}
                                  className="text-gold"
                                />

                                <span className="text-[10px] uppercase tracking-[0.2em] text-gold">

                                  Discover {destination.name}

                                </span>

                              </div>

                              <h4 className="font-serif text-3xl text-ivory">

                                {highlight}

                              </h4>

                              <p className="mt-4 font-serif text-xl italic leading-relaxed text-ivory/70">

                                Include {highlight} in your
                                personalised journey through{" "}
                                {destination.name}.

                              </p>

                              {/* Destination Information */}

                              <div className="mt-7 grid grid-cols-1 gap-5 border-y border-ivory/10 py-6 sm:grid-cols-2">

                                <div>

                                  <p className="text-[10px] uppercase tracking-widest text-gold">

                                    Destination travel season

                                  </p>

                                  <p className="mt-2 text-sm text-ivory/80">

                                    {destination.bestTime}

                                  </p>

                                </div>

                                <div>

                                  <p className="text-[10px] uppercase tracking-widest text-gold">

                                    Overall trip duration

                                  </p>

                                  <p className="mt-2 text-sm text-ivory/80">

                                    {destination.idealDuration}

                                  </p>

                                </div>

                              </div>

                              {/* Experiences */}

                              <p className="mb-4 mt-7 text-[10px] uppercase tracking-widest text-gold">

                                Experiences in {destination.name}

                              </p>

                              <div className="flex flex-wrap gap-2">

                                {destination.experiences.map(
                                  (experience) => (

                                    <span
                                      key={experience}
                                      className="border border-gold/20 px-3 py-2 text-xs text-ivory/70"
                                    >

                                      {experience}

                                    </span>

                                  )
                                )}

                              </div>

                            </div>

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

        {/* Bottom Information */}

        <div className="mt-10 flex items-center gap-3">

          <span className="h-px w-8 bg-gold/40" />

          <p className="text-xs tracking-wide text-ivory/40">

            Select a highlight to discover more.

          </p>

        </div>

      </Container>
    </section>
  );
}