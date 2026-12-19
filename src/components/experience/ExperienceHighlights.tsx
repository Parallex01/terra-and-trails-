"use client";

import { useState } from "react";
import Image from "next/image";

import {
  Plus,
  Minus,
  Compass,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import Container from "../ui/Container";

import type {
  Experience,
} from "../../types/experience";

interface ExperienceHighlightsProps {
  experience: Experience;
}

export default function ExperienceHighlights({
  experience,
}: ExperienceHighlightsProps) {
  const reduceMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] =
    useState<number | null>(0);

  function toggleHighlight(index: number) {
    setActiveIndex((previous) =>
      previous === index ? null : index
    );
  }

  if (experience.highlights.length === 0) {
    return null;
  }

  const imageIndex = activeIndex ?? 0;

  const activeImage =
    experience.gallery.length > 0
      ? experience.gallery[
          imageIndex % experience.gallery.length
        ]
      : experience.image;

  return (
    <section
      id="experience-highlights"
      className="
        section-padding
        bg-forest text-ivory
      "
    >
      <Container>
        {/* ==================================
            SECTION HEADING
        ================================== */}

        <div className="mb-12 lg:mb-16">
          <div className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-gold" />

            <p className="text-[10px] uppercase tracking-[0.25em] text-gold">
              02 — Extraordinary Moments
            </p>
          </div>

          <h2
            className="
              font-serif
              text-[clamp(3rem,5vw,5.5rem)]
              leading-none
            "
          >
            What awaits

            <span className="italic text-gold">
              {" "}you.
            </span>
          </h2>

          <p className="mt-6 max-w-xl text-sm leading-loose text-ivory/65">
            Discover the moments, encounters and
            remarkable details that make this
            experience worth remembering.
          </p>
        </div>

        {/* ==================================
            MAIN CONTENT
        ================================== */}

        <div
          className="
            grid items-start gap-10
            lg:grid-cols-2 lg:gap-16
          "
        >
          {/* LEFT — INTERACTIVE IMAGE */}

          <div
            className="
              relative isolate
              aspect-[4/4.2]
              overflow-hidden
              bg-dark
              lg:sticky lg:top-32
            "
          >
            <AnimatePresence mode="sync">
              <motion.div
                key={activeImage}
                initial={
                  reduceMotion
                    ? false
                    : {
                        opacity: 0,
                        scale: 1.04,
                      }
                }
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: reduceMotion ? 0 : 0.7,
                }}
                className="absolute inset-0"
              >
                <Image
                  src={activeImage}
                  alt={`Representative photograph for ${experience.title}`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 50vw"
                  className="object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/10" />

            <div className="absolute left-7 top-7">
              <Compass
                size={37}
                strokeWidth={0.8}
                className="text-gold"
              />
            </div>

            <div className="absolute bottom-8 left-7 right-7">
              <p className="mb-3 text-[10px] uppercase tracking-[0.2em] text-gold">
                The Experience Collection
              </p>

              <h3 className="font-serif text-4xl italic text-ivory">
                {experience.highlights[imageIndex]?.title}
              </h3>
              
            </div>
          </div>

          {/* RIGHT — HIGHLIGHT ACCORDION */}

          <div>
            {experience.highlights.map(
              (highlight, index) => {
                const isActive =
                  activeIndex === index;

                const buttonId =
                  `experience-highlight-button-${index}`;

                const panelId =
                  `experience-highlight-panel-${index}`;

                return (
                  <div
                    key={highlight.title}
                    className="
                      border-b
                      border-white/15
                    "
                  >
                    <button
                      id={buttonId}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      onClick={() =>
                        toggleHighlight(index)
                      }
                      className="
                        group flex w-full
                        items-center gap-5
                        py-7 text-left
                        sm:gap-7 sm:py-9
                      "
                    >
                      <span
                        className="
                          shrink-0
                          font-serif text-3xl
                          text-gold
                        "
                      >
                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}
                      </span>

                      <span
                        className={`
                          flex-1 font-serif
                          text-2xl leading-tight
                          transition-colors
                          sm:text-3xl
                          ${
                            isActive
                              ? "text-gold"
                              : "text-ivory group-hover:text-gold"
                          }
                        `}
                      >
                        {highlight.title}
                      </span>

                      <span
                        className={`
                          flex h-10 w-10 shrink-0
                          items-center justify-center
                          rounded-full border
                          transition-colors
                          ${
                            isActive
                              ? "border-gold bg-gold text-dark"
                              : "border-white/20 text-gold"
                          }
                        `}
                      >
                        {isActive ? (
                          <Minus
                            size={18}
                            strokeWidth={1.3}
                          />
                        ) : (
                          <Plus
                            size={18}
                            strokeWidth={1.3}
                          />
                        )}
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      aria-hidden={!isActive}
                    >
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
                              duration: reduceMotion
                                ? 0
                                : 0.35,
                            }}
                            className="overflow-hidden"
                          >
                            <p
                              className="
                                pb-8 pl-12
                                text-sm leading-[1.9]
                                text-ivory/70
                                sm:pl-16
                                sm:text-base
                              "
                            >
                              {highlight.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                );
              }
            )}

            <div className="mt-10 flex items-center gap-4">
              <Compass
                size={22}
                strokeWidth={1}
                className="shrink-0 text-gold"
              />

              <p className="font-serif text-xl italic text-gold">
                The extraordinary is in the details.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}