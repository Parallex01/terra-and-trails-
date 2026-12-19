import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowDown,
  ArrowUpRight,
  CalendarDays,
  Clock,
  MapPin,
  Mountain,
  Users,
  Check,
  X,
  Compass,
} from "lucide-react";

import Container from "../../../components/ui/Container";

import ExperienceOverview from "../../../components/experience/ExperienceOverview";

import ExperienceHighlights from "../../../components/experience/ExperienceHighlights";

import ExperienceGallery from "../../../components/experience/ExperienceGallery";

import {
  experiences,
  getExperienceBySlug,
} from "../../../data/experiences";

// ========================================
// PAGE PROPS
// ========================================

interface ExperiencePageProps {
  params: Promise<{
    slug: string;
  }>;
}

// ========================================
// STATIC EXPORT CONFIGURATION
// ========================================

export const dynamicParams = false;

export function generateStaticParams() {
  return experiences.map((experience) => ({
    slug: experience.slug,
  }));
}

// ========================================
// DYNAMIC SEO METADATA
// ========================================

export async function generateMetadata({
  params,
}: ExperiencePageProps): Promise<Metadata> {
  const { slug } = await params;

  const experience =
    getExperienceBySlug(slug);

  if (!experience) {
    return {
      title: "Experience Not Found",
    };
  }

  return {
    title: experience.title,

    description: experience.description,

    openGraph: {
      title: `${experience.title} | Terra & Trails`,

      description: experience.description,

      images: [
        {
          url: experience.heroImage,
          alt: experience.title,
        },
      ],
    },
  };
}

// ========================================
// MAIN EXPERIENCE DETAIL PAGE
// ========================================

export default async function ExperiencePage({
  params,
}: ExperiencePageProps) {
  const { slug } = await params;

  const experience =
    getExperienceBySlug(slug);

  if (!experience) {
    notFound();
  }

  const information = [
    {
      icon: Clock,
      label: "Duration",
      value: experience.duration,
    },
    {
      icon: Mountain,
      label: "Difficulty",
      value: experience.difficulty,
    },
    {
      icon: Users,
      label: "Group Size",
      value: experience.groupSize,
    },
    {
      icon: CalendarDays,
      label: "Best Time",
      value: experience.bestTime,
    },
  ];

  return (
    <main>
      {/* ==================================
          01 — CINEMATIC EXPERIENCE HERO
      ================================== */}

      <section
        className="
          relative isolate flex
          min-h-[85svh]
          items-end overflow-hidden
          bg-dark text-ivory
        "
      >
        {/* BACKGROUND IMAGE */}

        <Image
          src={experience.heroImage}
          alt={`Illustrative photograph for ${experience.title}`}
          fill
          priority
          sizes="100vw"
          style={{
            objectPosition:
              experience.position || "center",
          }}
          className="object-cover"
        />

        {/* CINEMATIC OVERLAYS */}

        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/30 to-black/10" />

        <div className="absolute inset-0 bg-gradient-to-t from-dark via-black/20 to-black/35" />

        {/* HERO CONTENT */}

        <Container
          className="
            relative w-full
            pb-16 pt-40
            sm:pb-20
            lg:pb-24
          "
        >
          {/* BACK LINK */}

          <Link
            href="/experiences/"
            className="
              group mb-12 inline-flex
              items-center gap-3
              text-[10px] uppercase
              tracking-[0.18em]
              text-ivory/75
              transition-colors
              hover:text-gold
            "
          >
            <ArrowLeft
              size={17}
              strokeWidth={1.4}
              className="
                text-gold
                transition-transform
                group-hover:-translate-x-1
              "
            />

            All Experiences
          </Link>

          {/* CATEGORY AND DESTINATION */}

          <div
            className="
              mb-7 flex flex-wrap
              items-center gap-4
            "
          >
            <span className="h-px w-10 bg-gold" />

            <span className="text-[10px] uppercase tracking-[0.2em] text-gold">
              {experience.category}
            </span>

            <span className="h-1 w-1 rounded-full bg-gold" />

            <span
              className="
                inline-flex items-center gap-2
                text-[10px] uppercase
                tracking-[0.2em]
                text-ivory/80
              "
            >
              <MapPin
                size={14}
                strokeWidth={1.4}
                className="text-gold"
              />

              {experience.destination}
            </span>
          </div>

          {/* EXPERIENCE TITLE */}

          <h1
            className="
              max-w-5xl
              font-serif
              text-[clamp(3.5rem,7.5vw,8rem)]
              leading-[0.95]
              tracking-tight
              text-ivory
            "
          >
            {experience.title}
          </h1>

          {/* SUBTITLE */}

          <p
            className="
              mt-5 max-w-3xl
              font-serif
              text-[clamp(1.8rem,3vw,3.5rem)]
              italic leading-tight
              text-gold
            "
          >
            {experience.subtitle}
          </p>

          {/* DESCRIPTION */}

          <p
            className="
              mt-7 max-w-xl
              text-sm leading-loose
              text-ivory/75
              sm:text-base
            "
          >
            {experience.description}
          </p>

          {/* HERO BUTTONS */}

          <div
            className="
              mt-9 flex flex-wrap
              items-center gap-7
            "
          >
            <Link
              href="/journeys/#bespoke-journeys"
              className="
                group inline-flex
                items-center gap-5
                bg-gold px-7 py-5
                text-[11px] font-semibold
                uppercase tracking-widest
                text-dark
                transition-colors
                hover:bg-ivory
              "
            >
              Plan This Experience

              <ArrowUpRight
                size={18}
                strokeWidth={1.4}
                className="
                  transition-transform
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                "
              />
            </Link>

            <a
              href="#experience-overview"
              className="
                group inline-flex
                items-center gap-3
                border-b border-gold/50
                pb-2 text-[10px]
                uppercase tracking-widest
                text-ivory
                transition-colors
                hover:text-gold
              "
            >
              Discover More

              <ArrowDown
                size={16}
                strokeWidth={1.4}
                className="
                  text-gold
                  transition-transform
                  group-hover:translate-y-1
                "
              />
            </a>
          </div>
        </Container>
      </section>

      {/* ==================================
          02 — EXPERIENCE INFORMATION BAR
      ================================== */}

      <section className="bg-forest text-ivory">
        <Container>
          <div
            className="
              grid grid-cols-2
              gap-x-6 gap-y-8
              py-9
              lg:grid-cols-4 lg:py-11
            "
          >
            {information.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="flex items-start gap-4"
                >
                  <Icon
                    size={25}
                    strokeWidth={1.1}
                    className="shrink-0 text-gold"
                  />

                  <div>
                    <p className="text-[9px] uppercase tracking-[0.15em] text-gold">
                      {item.label}
                    </p>

                    <p className="mt-2 font-serif text-xl sm:text-2xl">
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      {/* ==================================
          03 — EXPERIENCE OVERVIEW
      ================================== */}

      <ExperienceOverview
        experience={experience}
      />

      {/* ==================================
          04 — EXPERIENCE HIGHLIGHTS
      ================================== */}

      <ExperienceHighlights
        key={experience.slug}
        experience={experience}
      />

      {/* ==================================
          05 — EXPERIENCE GALLERY
      ================================== */}

      <ExperienceGallery
        key={`gallery-${experience.slug}`}
        experience={experience}
      />

      {/* ==================================
          06 — INCLUSIONS AND EXCLUSIONS
      ================================== */}

      <section className="section-padding bg-[#e9e4da] text-forest">
        <Container>
          <div className="mb-12">
            <div className="mb-6 flex items-center gap-4">
              <span className="h-px w-10 bg-[#947649]" />

              <p className="text-[10px] uppercase tracking-[0.25em] text-[#947649]">
                04 — Thoughtfully Curated
              </p>
            </div>

            <h2
              className="
                font-serif
                text-[clamp(3rem,5vw,5rem)]
                leading-none
              "
            >
              Every detail.

              <span className="block italic text-[#947649]">
                Considered.
              </span>
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-loose text-charcoal/70">
              Understand what your proposed experience
              may include before personalising your
              journey.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {/* INCLUSIONS */}

            <div className="bg-ivory p-7 sm:p-10">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-forest text-gold">
                  <Check
                    size={22}
                    strokeWidth={1.4}
                  />
                </div>

                <h3 className="font-serif text-3xl">
                  What's Included
                </h3>
              </div>

              <ul className="space-y-5">
                {experience.inclusions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3"
                  >
                    <Check
                      size={16}
                      strokeWidth={1.5}
                      className="mt-1 shrink-0 text-[#947649]"
                    />

                    <span className="text-sm leading-relaxed text-charcoal/75">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* EXCLUSIONS */}

            <div className="bg-ivory p-7 sm:p-10">
              <div className="mb-7 flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-forest/20 text-forest">
                  <X
                    size={22}
                    strokeWidth={1.4}
                  />
                </div>

                <h3 className="font-serif text-3xl">
                  What's Not Included
                </h3>
              </div>

              <ul className="space-y-5">
                {experience.exclusions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3"
                  >
                    <X
                      size={16}
                      strokeWidth={1.4}
                      className="mt-1 shrink-0 text-charcoal/45"
                    />

                    <span className="text-sm leading-relaxed text-charcoal/75">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="mt-7 text-xs leading-relaxed text-charcoal/60">
            Experience arrangements, inclusions,
            activity requirements and availability
            are subject to confirmation during
            personalised travel planning.
          </p>
        </Container>
      </section>

      {/* ==================================
          07 — RELATED JOURNEYS

          Upcoming Step 13.13
      ================================== */}

      {/* ==================================
          08 — PLAN YOUR JOURNEY CTA
      ================================== */}

      <section className="section-padding bg-forest text-ivory">
        <Container>
          <div className="mx-auto max-w-3xl text-center">
            <Compass
              size={48}
              strokeWidth={0.8}
              className="mx-auto mb-8 text-gold"
            />

            <p className="mb-6 text-[10px] uppercase tracking-[0.25em] text-gold">
              Make It Your Own
            </p>

            <h2
              className="
                font-serif
                text-[clamp(3rem,5.5vw,6rem)]
                leading-none
              "
            >
              Your adventure

              <span className="block italic text-gold">
                begins here.
              </span>
            </h2>

            <p className="mx-auto mt-7 max-w-xl text-sm leading-loose text-ivory/65">
              Let us create a journey around the
              experiences that inspire you. Every
              detail, thoughtfully personalised
              to your way of travelling.
            </p>

            <Link
              href="/journeys/#bespoke-journeys"
              className="
                group mt-9 inline-flex
                items-center gap-5
                bg-gold px-8 py-5
                text-[11px] font-semibold
                uppercase tracking-widest
                text-dark
                transition-colors
                hover:bg-ivory
              "
            >
              Plan Your Journey

              <ArrowUpRight
                size={19}
                strokeWidth={1.4}
                className="
                  transition-transform
                  group-hover:-translate-y-1
                  group-hover:translate-x-1
                "
              />
            </Link>

            <div className="mt-7">
              <Link
                href="/experiences/"
                className="
                  inline-flex items-center gap-3
                  text-[10px] uppercase
                  tracking-widest
                  text-ivory/65
                  transition-colors
                  hover:text-gold
                "
              >
                <ArrowLeft
                  size={15}
                  strokeWidth={1.3}
                />

                Explore Other Experiences
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}