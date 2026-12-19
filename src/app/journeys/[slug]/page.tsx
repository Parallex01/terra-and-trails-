import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

import { notFound } from "next/navigation";

import {
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  Compass,
  Users,
  MapPin,
  Check,
} from "lucide-react";

import Container from "../../../components/ui/Container";

import TourItinerary from "../../../components/tour/TourItinerary";
import JourneyRoute from "../../../components/tour/JourneyRoute";
import JourneyAccommodation from "../../../components/tour/JourneyAccommodation";

import {
  tours,
  getTourBySlug,
} from "../../../data/tours";

// ========================================
// PAGE PROPS
// ========================================

interface JourneyPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// ========================================
// STATIC ROUTE GENERATION
// ========================================

export const dynamicParams = false;

export function generateStaticParams() {
  return tours.map((tour) => ({
    slug: tour.slug,
  }));
}

// ========================================
// DYNAMIC METADATA
// ========================================

export async function generateMetadata({
  params,
}: JourneyPageProps): Promise<Metadata> {
  const { slug } = await params;

  const tour = getTourBySlug(slug);

  if (!tour) {
    return {
      title: "Journey Not Found",
    };
  }

  return {
    title: tour.title,
    description: tour.description,

    openGraph: {
      title: `${tour.title} | Terra & Trails`,
      description: tour.description,
      images: [
        {
          url: tour.heroImage,
          alt: tour.title,
        },
      ],
    },
  };
}

// ========================================
// INDIVIDUAL JOURNEY PAGE
// ========================================

export default async function JourneyPage({
  params,
}: JourneyPageProps) {
  const { slug } = await params;

  const tour = getTourBySlug(slug);

  if (!tour) {
    notFound();
  }

  // ======================================
  // JOURNEY INFORMATION
  // ======================================

  const journeyInfo = [
    {
      icon: CalendarDays,
      label: "Duration",
      value: `${tour.duration} Days / ${tour.nights} Nights`,
    },
    {
      icon: Compass,
      label: "Travel Style",
      value: tour.category,
    },
    {
      icon: Users,
      label: "Group Size",
      value: tour.groupSize,
    },
    {
      icon: MapPin,
      label: "Destination",
      value: tour.destination,
    },
  ];

  return (
    <main>

      {/* ==================================
          01 — CINEMATIC JOURNEY HERO
      ================================== */}

      <section className="relative isolate flex min-h-[85svh] items-end overflow-hidden bg-dark text-ivory">

        {/* Background Image */}

        <Image
          src={tour.heroImage}
          alt={`${tour.destination} travel landscape`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
          style={{
            objectPosition: tour.position ?? "center",
          }}
        />

        {/* Background Overlays */}

        <div className="absolute inset-0 bg-black/25" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/25 to-black/20" />

        {/* Hero Content */}

        <Container className="relative z-10 pb-20 pt-40">

          {/* Back Navigation */}

          <Link
            href="/journeys/"
            className="group mb-10 inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-ivory/70 transition-colors hover:text-gold"
          >

            <ArrowLeft
              size={16}
              strokeWidth={1.5}
              className="transition-transform group-hover:-translate-x-1"
            />

            All Journeys

          </Link>

          {/* Destination and Category */}

          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-gold">

            {tour.destination} — {tour.category}

          </p>

          {/* Journey Title */}

          <h1 className="max-w-6xl font-serif text-[clamp(3.5rem,8vw,9rem)] leading-[0.95]">

            {tour.title}

          </h1>

          {/* Journey Subtitle */}

          <p className="mt-7 font-serif text-2xl italic text-ivory/80 md:text-4xl">

            {tour.subtitle}

          </p>

          {/* ==================================
              HERO ACTION BUTTONS
          ================================== */}

          <div className="mt-9 flex flex-wrap items-center gap-5">

            {/* View Itinerary */}

            {tour.itinerary.length > 0 && (

              <a
                href="#journey-itinerary"
                className="group inline-flex items-center gap-6 border border-gold bg-gold px-7 py-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-dark transition-colors duration-300 hover:bg-transparent hover:text-gold"
              >

                View Itinerary

                <ArrowUpRight
                  size={18}
                  strokeWidth={1.5}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />

              </a>

            )}

            {/* Tailor Journey */}

            <Link
              href="/journeys/#bespoke-journeys"
              className="group inline-flex items-center gap-4 border border-ivory/40 px-7 py-4 text-[11px] uppercase tracking-[0.15em] text-ivory transition-colors duration-300 hover:border-gold hover:text-gold"
            >

              Tailor This Journey

              <ArrowUpRight
                size={18}
                strokeWidth={1.5}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />

            </Link>

          </div>

        </Container>

      </section>

      {/* ==================================
          02 — JOURNEY INFORMATION BAR
      ================================== */}

      <section className="bg-forest text-ivory">

        <Container>

          <div className="grid grid-cols-2 divide-y divide-ivory/10 lg:grid-cols-4 lg:divide-x lg:divide-y-0">

            {journeyInfo.map((item) => {

              const Icon = item.icon;

              return (

                <div
                  key={item.label}
                  className="flex flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:px-8"
                >

                  <Icon
                    size={26}
                    strokeWidth={1.2}
                    className="shrink-0 text-gold"
                  />

                  <div>

                    <p className="text-[10px] uppercase tracking-widest text-ivory/50">

                      {item.label}

                    </p>

                    <p className="mt-2 text-sm text-ivory">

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
          03 — JOURNEY OVERVIEW
      ================================== */}

      <section
        id="journey-overview"
        className="section-padding bg-ivory text-forest"
      >

        <Container>

          <div className="grid gap-14 lg:grid-cols-[1.4fr_1fr]">

            {/* LEFT — JOURNEY DESCRIPTION */}

            <div>

              <div className="mb-6 flex items-center gap-4">

                <span className="h-px w-10 bg-forest/40" />

                <p className="text-xs uppercase tracking-[0.25em] text-forest/60">

                  01 — The Journey

                </p>

              </div>

              <h2 className="font-serif text-5xl leading-none md:text-7xl">

                Beyond the

                <span className="block italic">

                  itinerary.

                </span>

              </h2>

              <p className="mt-8 font-serif text-2xl italic leading-relaxed text-charcoal/75">

                {tour.overview}

              </p>

              {/* Destination Navigation */}

              <Link
                href={`/destinations/${tour.destinationSlug}/`}
                className="group mt-8 inline-flex items-center gap-4 border-b border-forest/30 pb-3 text-xs uppercase tracking-[0.15em] text-forest transition-colors hover:text-[#8c7046]"
              >

                Discover {tour.destination}

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.5}
                  className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                />

              </Link>

            </div>

            {/* RIGHT — JOURNEY HIGHLIGHTS */}

            <div className="border border-forest/15 p-8 md:p-10">

              <p className="mb-7 text-xs uppercase tracking-[0.2em] text-forest/60">

                Journey Highlights

              </p>

              <div className="space-y-5">

                {tour.highlights.map((highlight) => (

                  <div
                    key={highlight}
                    className="flex items-start gap-4 border-b border-forest/10 pb-5"
                  >

                    <Check
                      size={18}
                      strokeWidth={1.5}
                      className="mt-1 shrink-0 text-[#8c7046]"
                    />

                    <p className="font-serif text-xl">

                      {highlight}

                    </p>

                  </div>

                ))}

              </div>

              {/* Best Travel Season */}

              <div className="mt-7">

                <p className="text-[10px] uppercase tracking-widest text-forest/50">

                  Recommended Travel Season

                </p>

                <p className="mt-3 font-serif text-2xl">

                  {tour.bestTime}

                </p>

              </div>

              {/* Difficulty */}

              <div className="mt-6 border-t border-forest/10 pt-6">

                <p className="text-[10px] uppercase tracking-widest text-forest/50">

                  Journey Difficulty

                </p>

                <p className="mt-3 font-serif text-2xl">

                  {tour.difficulty}

                </p>

              </div>

            </div>

          </div>

        </Container>

      </section>

      {/* ==================================
          04 — INTERACTIVE DAY-BY-DAY ITINERARY
      ================================== */}

      <TourItinerary
        key={tour.slug}
        tour={tour}
      />

     {/* ==================================
    05 — EXPEDITION ROUTE MAP
================================== */}

<JourneyRoute
  key={`route-${tour.slug}`}
  tour={tour}
/>


      {/* ==================================
    06 — ACCOMMODATION SHOWCASE
================================== */}

<JourneyAccommodation
  key={`accommodation-${tour.slug}`}
  tour={tour}
/>

      {/* ==================================
          07 — INCLUSIONS AND EXCLUSIONS
          Upcoming Section
      ================================== */}


      {/* ==================================
          08 — JOURNEY GALLERY
          Upcoming Section
      ================================== */}


      {/* ==================================
          09 — JOURNEY ENQUIRY
          Upcoming Section
      ================================== */}


      {/* ==================================
          10 — RELATED JOURNEYS
          Upcoming Section
      ================================== */}


      {/* ==================================
          RETURN TO COLLECTION
      ================================== */}

      <section className="section-padding border-t border-gold/10 bg-forest text-ivory">

        <Container className="text-center">

          <p className="mb-5 text-xs uppercase tracking-[0.25em] text-gold">

            Keep Exploring

          </p>

          <h2 className="font-serif text-5xl leading-none md:text-7xl">

            The world has

            <span className="mt-2 block italic text-gold">

              so much more.

            </span>

          </h2>

          <p className="mx-auto mt-7 max-w-xl font-serif text-xl italic leading-relaxed text-ivory/60">

            Beyond every horizon lies another story
            waiting to be discovered.

          </p>

          <Link
            href="/journeys/#journey-collection"
            className="group mt-9 inline-flex items-center gap-6 border border-gold px-8 py-5 text-xs uppercase tracking-[0.15em] text-gold transition-colors duration-300 hover:bg-gold hover:text-dark"
          >

            Explore More Journeys

            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />

          </Link>

        </Container>

      </section>

    </main>
  );
}