"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Pause,
  Play,
} from "lucide-react";

import { heroSlides } from "../../data/hero";
import { cn } from "../../lib/utils";

import Container from "../ui/Container";
import Button from "../ui/Button";

const SLIDE_DURATION = 8000;

export default function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const reduceMotion = useReducedMotion();

  const slide = heroSlides[activeIndex];

  function nextSlide() {
    setActiveIndex(
      (previous) =>
        (previous + 1) % heroSlides.length
    );
  }

  function previousSlide() {
    setActiveIndex(
      (previous) =>
        (previous - 1 + heroSlides.length) %
        heroSlides.length
    );
  }

  useEffect(() => {
    if (paused || reduceMotion) return;

    const timer = window.setTimeout(() => {
      setActiveIndex(
        (previous) =>
          (previous + 1) % heroSlides.length
      );
    }, SLIDE_DURATION);

    return () => window.clearTimeout(timer);
  }, [activeIndex, paused, reduceMotion]);

  return (
    <section
      id="hero"
      aria-label="Featured travel journeys"
      className="
        relative isolate
        flex min-h-[720px]
        w-full flex-col
        overflow-hidden
        bg-dark text-ivory
        lg:min-h-[100svh]
      "
    >
      {/* Cinematic Background */}

      <AnimatePresence initial={false}>
        <motion.div
          key={slide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: reduceMotion ? 0 : 1.4,
          }}
          className="absolute inset-0 -z-30"
        >
          <motion.div
            initial={{ scale: 1 }}
            animate={{
              scale: reduceMotion ? 1 : 1.09,
            }}
            transition={{
              duration: reduceMotion ? 0 : 11,
              ease: "linear",
            }}
            className="absolute inset-0"
          >
            <Image
              src={slide.image}
              alt=""
              fill
              priority={activeIndex === 0}
              sizes="100vw"
              className="object-cover"
              style={{
                objectPosition: slide.position,
              }}
            />
          </motion.div>
        </motion.div>
      </AnimatePresence>

      {/* Cinematic Overlays */}

      <div className="pointer-events-none absolute inset-0 -z-20 bg-black/15" />

      <div className="pointer-events-none absolute inset-0 -z-20 bg-linear-to-r from-black/75 via-black/25 to-transparent" />

      <div className="pointer-events-none absolute inset-0 -z-20 bg-linear-to-b from-black/45 via-transparent to-black/65" />

      {/* Main Hero Content */}

      <Container className="relative flex flex-1 items-center pb-12 pt-36 sm:pb-16 lg:pt-32">
        <div className="w-full max-w-5xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{
                opacity: 0,
                y: reduceMotion ? 0 : 24,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: reduceMotion ? 0 : -12,
              }}
              transition={{
                duration: reduceMotion ? 0 : 0.65,
                ease: "easeOut",
              }}
            >
              {/* Eyebrow */}

              <div className="mb-7 flex items-center gap-4">
                <span className="h-px w-10 bg-gold sm:w-14" />

                <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-gold sm:text-[11px]">
                  {slide.eyebrow}
                </p>
              </div>

              {/* Main Heading */}

              <h1
                className="
                  font-serif
                  text-[clamp(3.8rem,8.5vw,9rem)]
                  font-normal
                  leading-[0.88]
                  tracking-[-0.035em]
                  text-ivory
                "
              >
                <span className="block">
                  {slide.title}
                </span>

                <span className="mt-2 block italic">
                  {slide.italicTitle}
                </span>
              </h1>

              {/* Description */}

              <p className="mt-8 max-w-lg text-sm leading-7 text-ivory/80 sm:text-base sm:leading-8">
                {slide.description}
              </p>

              {/* Action Buttons */}

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Button
                  href={slide.href}
                  className="min-h-13"
                >
                  {slide.buttonText}
                </Button>

                <Button
                  href="#journey-cta"
                  variant="outline"
                  showArrow={false}
                  className="min-h-13"
                >
                  Plan Your Journey
                </Button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </Container>

      {/* Vertical Editorial Label */}

      <div className="absolute right-7 top-1/2 hidden -translate-y-1/2 items-center gap-5 lg:flex">
        <span
          className="text-[9px] uppercase tracking-[0.35em] text-white/60"
          style={{
            writingMode: "vertical-rl",
          }}
        >
          The world is waiting
        </span>

        <span className="h-20 w-px bg-white/30" />
      </div>

      {/* Bottom Navigation */}

      <div className="relative z-20">
        <Container>
          <div className="flex items-center justify-between gap-4 border-t border-white/20 py-6 sm:py-7">
            {/* Location */}

            <div className="hidden min-w-48 items-center gap-4 md:flex">
              <MapPin
                size={22}
                strokeWidth={1.2}
                className="text-gold"
              />

              <div>
                <p className="text-[9px] uppercase tracking-[0.2em] text-white/55">
                  {slide.category}
                </p>

                <p className="mt-1 text-sm text-ivory">
                  {slide.location}
                </p>
              </div>
            </div>

            {/* Scroll Indicator */}

            <a
              href="#brand-intro"
              aria-label="Scroll to brand introduction"
              className="group flex items-center gap-3 text-white/70 transition-colors hover:text-gold"
            >
              <motion.div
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
                  size={20}
                  strokeWidth={1.3}
                />
              </motion.div>

              <span className="hidden text-[9px] uppercase tracking-[0.2em] sm:block">
                Scroll to explore
              </span>
            </a>

            {/* Slideshow Controls */}

            <div className="flex items-center gap-2 sm:gap-4">
              <span className="text-xs tabular-nums text-ivory/80">
                {String(activeIndex + 1).padStart(2, "0")}
                <span className="mx-1 text-white/40">
                  /
                </span>
                {String(heroSlides.length).padStart(2, "0")}
              </span>

              {/* Progress Indicators */}

              <div className="hidden items-center gap-2 sm:flex">
                {heroSlides.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`Go to slide ${index + 1}`}
                    aria-pressed={
                      index === activeIndex
                    }
                    onClick={() =>
                      setActiveIndex(index)
                    }
                    className="flex h-10 items-center"
                  >
                    <span
                      className={cn(
                        "relative block h-px overflow-hidden bg-white/30",
                        "transition-all duration-300",
                        index === activeIndex
                          ? "w-12"
                          : "w-5"
                      )}
                    >
                      {index === activeIndex && (
                        <span
                          key={`${activeIndex}-${paused}`}
                          className={cn(
                            "absolute inset-y-0 left-0 bg-gold",
                            paused || reduceMotion
                              ? "w-full"
                              : "hero-slide-progress"
                          )}
                        />
                      )}
                    </span>
                  </button>
                ))}
              </div>

              {/* Pause / Play */}

              {!reduceMotion && (
                <button
                  type="button"
                  aria-label={
                    paused
                      ? "Play slideshow"
                      : "Pause slideshow"
                  }
                  onClick={() =>
                    setPaused(!paused)
                  }
                  className="flex h-10 w-9 items-center justify-center text-ivory transition-colors hover:text-gold"
                >
                  {paused ? (
                    <Play size={15} />
                  ) : (
                    <Pause size={15} />
                  )}
                </button>
              )}

              {/* Previous */}

              <button
                type="button"
                aria-label="Previous slide"
                onClick={previousSlide}
                className="
                  flex h-10 w-10
                  items-center justify-center
                  border border-white/30
                  transition-all duration-300
                  hover:border-gold
                  hover:bg-gold hover:text-dark
                  sm:h-12 sm:w-12
                "
              >
                <ChevronLeft
                  size={20}
                  strokeWidth={1.3}
                />
              </button>

              {/* Next */}

              <button
                type="button"
                aria-label="Next slide"
                onClick={nextSlide}
                className="
                  flex h-10 w-10
                  items-center justify-center
                  border border-white/30
                  transition-all duration-300
                  hover:border-gold
                  hover:bg-gold hover:text-dark
                  sm:h-12 sm:w-12
                "
              >
                <ChevronRight
                  size={20}
                  strokeWidth={1.3}
                />
              </button>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}