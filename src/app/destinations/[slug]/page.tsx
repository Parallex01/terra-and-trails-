import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  ArrowLeft,
  CalendarDays,
  Clock,
  MapPin,
} from "lucide-react";


import Container from "../../../components/ui/Container";
import DestinationHighlights from "../../../components/destination/DestinationHighlights";

import {
  destinations,
  getDestinationBySlug,
} from "../../../data/destinations";

interface DestinationPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// ========================================
// STATIC ROUTE GENERATION
// ========================================

export const dynamicParams = false;

export function generateStaticParams() {
  return destinations.map((destination) => ({
    slug: destination.slug,
  }));
}

// ========================================
// PAGE METADATA
// ========================================

export async function generateMetadata({
  params,
}: DestinationPageProps): Promise<Metadata> {
  const { slug } = await params;

  const destination = getDestinationBySlug(slug);

  if (!destination) {
    return {
      title: "Destination Not Found",
    };
  }

  return {
    title: destination.name,
    description: destination.description,
  };
}

// ========================================
// DESTINATION PAGE
// ========================================

export default async function DestinationPage({
  params,
}: DestinationPageProps) {
  const { slug } = await params;

  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  return (
    <>

      <main>

        {/* ==================================
            DESTINATION HERO
        ================================== */}

        <section className="relative isolate flex min-h-[85svh] items-end overflow-hidden bg-dark text-ivory">

          <Image
            src={destination.image}
            alt={destination.name}
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{
              objectPosition:
                destination.position ?? "center",
            }}
          />

          {/* Background Overlays */}

          <div className="absolute inset-0 bg-black/30" />

          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/30" />

          {/* Hero Content */}

          <Container className="relative z-10 pb-20 pt-40">

            {/* Back Navigation */}

            <Link
              href="/destinations/"
              className="mb-10 inline-flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-ivory/80 transition-colors hover:text-gold"
            >
              <ArrowLeft size={16} />

              All Destinations
            </Link>

            {/* Destination Location */}

            <div className="mb-5 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-gold">

              <MapPin size={16} />

              {destination.country} — {destination.region}

            </div>

            {/* Destination Name */}

            <h1 className="font-serif text-[clamp(4rem,10vw,10rem)] leading-none">

              {destination.name}

            </h1>

            {/* Destination Tagline */}

            <p className="mt-6 font-serif text-3xl italic text-ivory/90 md:text-4xl">

              {destination.tagline}

            </p>

          </Container>

        </section>

        {/* ==================================
            DESTINATION OVERVIEW
        ================================== */}

        <section className="section-padding bg-ivory">

          <Container>

            <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr]">

              {/* Overview Content */}

              <div>

                <p className="mb-5 text-xs uppercase tracking-[0.25em] text-forest/60">

                  Discover {destination.name}

                </p>

                <h2 className="font-serif text-5xl text-forest md:text-7xl">

                  Beyond the

                  <span className="block italic">

                    ordinary.

                  </span>

                </h2>

                <p className="mt-8 font-serif text-2xl italic leading-relaxed text-charcoal/80">

                  {destination.overview}

                </p>

              </div>

              {/* Journey Information Card */}

              <div className="border border-forest/15 p-8">

                <p className="mb-8 text-xs uppercase tracking-[0.2em] text-forest/60">

                  Journey Information

                </p>

                {/* Best Time to Visit */}

                <div className="flex gap-4 border-b border-forest/15 pb-6">

                  <CalendarDays
                    size={24}
                    className="shrink-0 text-forest"
                  />

                  <div>

                    <p className="text-xs uppercase tracking-wider text-charcoal/60">

                      Best time to visit

                    </p>

                    <p className="mt-2 text-lg text-forest">

                      {destination.bestTime}

                    </p>

                  </div>

                </div>

                {/* Ideal Duration */}

                <div className="mt-6 flex gap-4 border-b border-forest/15 pb-6">

                  <Clock
                    size={24}
                    className="shrink-0 text-forest"
                  />

                  <div>

                    <p className="text-xs uppercase tracking-wider text-charcoal/60">

                      Ideal duration

                    </p>

                    <p className="mt-2 text-lg text-forest">

                      {destination.idealDuration}

                    </p>

                  </div>

                </div>

                {/* Geographic Coordinates */}

                <div className="mt-6 flex gap-4">

                  <MapPin
                    size={24}
                    className="shrink-0 text-forest"
                  />

                  <div>

                    <p className="text-xs uppercase tracking-wider text-charcoal/60">

                      Geographic coordinates

                    </p>

                    <p className="mt-2 text-lg text-forest">

                      {destination.coordinateLabel ??
                        destination.country}

                    </p>

                  </div>

                </div>

              </div>

            </div>

          </Container>

        </section>

        {/* ==================================
            INTERACTIVE DESTINATION HIGHLIGHTS
        ================================== */}

        <DestinationHighlights
          destination={destination}
        />

      </main>
    </>
  );
}