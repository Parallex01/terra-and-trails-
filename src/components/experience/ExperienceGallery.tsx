"use client";

import {
  useEffect,
  useRef,
  useState,
} from "react";

import Image from "next/image";

import {
  ArrowLeft,
  ArrowRight,
  Expand,
  X,
} from "lucide-react";

import Container from "../ui/Container";

import type {
  Experience,
} from "../../types/experience";

interface ExperienceGalleryProps {
  experience: Experience;
}

export default function ExperienceGallery({
  experience,
}: ExperienceGalleryProps) {
  const images = experience.gallery;

  const [activeIndex, setActiveIndex] =
    useState(0);

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  function openGallery(index: number) {
    setActiveIndex(index);
    dialogRef.current?.showModal();
  }

  function closeGallery() {
    dialogRef.current?.close();
  }

  function nextImage() {
    if (images.length === 0) return;

    setActiveIndex(
      (previous) =>
        (previous + 1) % images.length
    );
  }

  function previousImage() {
    if (images.length === 0) return;

    setActiveIndex(
      (previous) =>
        (previous - 1 + images.length) %
        images.length
    );
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        !dialogRef.current?.open ||
        images.length === 0
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();

        setActiveIndex(
          (previous) =>
            (previous + 1) % images.length
        );
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();

        setActiveIndex(
          (previous) =>
            (previous - 1 + images.length) %
            images.length
        );
      }
    }

    window.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, [images.length]);

  if (images.length === 0) {
    return null;
  }

  return (
    <section
      id="experience-gallery"
      className="section-padding bg-ivory text-forest"
    >
      <Container>
        {/* ==================================
            SECTION HEADING
        ================================== */}

        <div
          className="
            mb-12 flex flex-col
            justify-between gap-6
            lg:flex-row lg:items-end
          "
        >
          <div>
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-[#947649]" />

              <p className="text-[10px] uppercase tracking-[0.25em] text-[#947649]">
                03 — Through the Lens
              </p>
            </div>

            <h2
              className="
                font-serif
                text-[clamp(3rem,5vw,5.5rem)]
                leading-none
              "
            >
              Moments worth

              <span className="block italic text-[#947649]">
                remembering.
              </span>
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-loose text-charcoal/65">
            A glimpse into the landscapes, encounters
            and extraordinary surroundings that
            inspire this experience.
          </p>
        </div>

        {/* ==================================
            IMAGE GRID
        ================================== */}

        <div
          className={`
            grid gap-4
            ${
              images.length === 1
                ? "grid-cols-1"
                : images.length === 2
                  ? "sm:grid-cols-2"
                  : "sm:grid-cols-2 lg:grid-cols-3"
            }
          `}
        >
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              aria-label={`View gallery photograph ${index + 1}`}
              onClick={() => openGallery(index)}
              className="
                group relative
                aspect-[4/4.5]
                overflow-hidden
                bg-forest text-left
              "
            >
              <Image
                src={image}
                alt={`Representative experience photograph ${index + 1}`}
                fill
                sizes="
                  (max-width: 639px) 100vw,
                  (max-width: 1023px) 50vw,
                  33vw
                "
                className="
                  object-cover
                  transition-transform
                  duration-[900ms]
                  group-hover:scale-105
                  motion-reduce:transform-none
                "
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10" />

              <span className="absolute left-5 top-5 font-serif text-2xl text-ivory">
                {String(index + 1).padStart(
                  2,
                  "0"
                )}
              </span>

              <span
                className="
                  absolute bottom-5 right-5
                  flex h-11 w-11
                  items-center justify-center
                  rounded-full
                  border border-white/40
                  bg-black/20 text-ivory
                  backdrop-blur-sm
                  transition-colors
                  group-hover:border-gold
                  group-hover:bg-gold
                  group-hover:text-dark
                "
              >
                <Expand
                  size={19}
                  strokeWidth={1.3}
                />
              </span>
            </button>
          ))}
        </div>

       

        {/* ==================================
            FULLSCREEN LIGHTBOX
        ================================== */}

        <dialog
          ref={dialogRef}
          aria-label={`${experience.title} photograph gallery`}
          onClick={(event) => {
            if (
              event.target === event.currentTarget
            ) {
              closeGallery();
            }
          }}
          className="
            fixed inset-0 m-auto
            h-dvh max-h-none
            w-screen max-w-none
            bg-dark p-0 text-ivory
            backdrop:bg-black/95
          "
        >
          <div
            className="
              flex h-full flex-col
              px-4 py-5
              sm:px-8
            "
          >
            {/* LIGHTBOX HEADER */}

            <div className="flex items-center justify-between gap-5">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-gold">
                  Through the Lens
                </p>

                <h3 className="mt-2 font-serif text-xl sm:text-3xl">
                  {experience.title}
                </h3>
              </div>

              <button
                type="button"
                aria-label="Close gallery"
                onClick={closeGallery}
                className="
                  flex h-11 w-11 shrink-0
                  items-center justify-center
                  rounded-full
                  border border-white/25
                  text-ivory
                  transition-colors
                  hover:border-gold
                  hover:text-gold
                "
              >
                <X
                  size={23}
                  strokeWidth={1.4}
                />
              </button>
            </div>

            {/* ACTIVE PHOTOGRAPH */}

            <div className="relative my-5 min-h-0 flex-1">
              <Image
                src={images[activeIndex]}
                alt={`Gallery photograph ${activeIndex + 1}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>

            {/* LIGHTBOX CONTROLS */}

            <div className="flex items-center justify-center gap-8">
              <button
                type="button"
                aria-label="Previous photograph"
                onClick={previousImage}
                disabled={images.length < 2}
                className="
                  flex h-11 w-11
                  items-center justify-center
                  rounded-full
                  border border-white/25
                  text-gold
                  transition-colors
                  hover:bg-gold
                  hover:text-dark
                  disabled:opacity-30
                "
              >
                <ArrowLeft
                  size={20}
                  strokeWidth={1.4}
                />
              </button>

              <p
                aria-live="polite"
                className="text-sm tracking-widest text-gold"
              >
                {String(activeIndex + 1).padStart(
                  2,
                  "0"
                )}

                {" / "}

                {String(images.length).padStart(
                  2,
                  "0"
                )}
              </p>

              <button
                type="button"
                aria-label="Next photograph"
                onClick={nextImage}
                disabled={images.length < 2}
                className="
                  flex h-11 w-11
                  items-center justify-center
                  rounded-full
                  border border-white/25
                  text-gold
                  transition-colors
                  hover:bg-gold
                  hover:text-dark
                  disabled:opacity-30
                "
              >
                <ArrowRight
                  size={20}
                  strokeWidth={1.4}
                />
              </button>
            </div>
          </div>
        </dialog>
      </Container>
    </section>
  );
}