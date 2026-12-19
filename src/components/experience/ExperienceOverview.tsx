import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  Compass,
  MapPin,
  Mountain,
  Users,
} from "lucide-react";

import Container from "../ui/Container";

import type {
  Experience,
} from "../../types/experience";

interface ExperienceOverviewProps {
  experience: Experience;
}

export default function ExperienceOverview({
  experience,
}: ExperienceOverviewProps) {
  const information = [
    {
      icon: Clock,
      label: "Experience Duration",
      value: experience.duration,
    },
    {
      icon: Mountain,
      label: "Difficulty Level",
      value: experience.difficulty,
    },
    {
      icon: Users,
      label: "Group Size",
      value: experience.groupSize,
    },
    {
      icon: CalendarDays,
      label: "Recommended Season",
      value: experience.bestTime,
    },
  ];

  return (
    <section
      id="experience-overview"
      className="section-padding bg-ivory text-forest"
    >
      <Container>
        <div
          className="
            grid items-start gap-12
            lg:grid-cols-[1.2fr_0.8fr]
            lg:gap-20
          "
        >
          {/* ==================================
              LEFT — EXPERIENCE DESCRIPTION
          ================================== */}

          <div>
            <div className="mb-7 flex items-center gap-4">
              <span className="h-px w-10 bg-[#947649]" />

              <p className="text-[10px] uppercase tracking-[0.25em] text-[#947649]">
                01 — The Experience
              </p>
            </div>

            <h2
              className="
                font-serif
                text-[clamp(3rem,5vw,5.5rem)]
                leading-[0.98]
                tracking-tight
              "
            >
              Beyond the

              <span className="block italic text-[#947649]">
                expected.
              </span>
            </h2>

            <p
              className="
                mt-8 font-serif
                text-2xl italic
                leading-relaxed
                text-[#947649]
                sm:text-3xl
              "
            >
              {experience.subtitle}
            </p>

            <p
              className="
                mt-6 max-w-2xl
                text-sm leading-[2]
                text-charcoal/75
                sm:text-base
              "
            >
              {experience.overview}
            </p>

            {/* DESTINATION LINK */}

            <div
              className="
                mt-9 flex flex-wrap
                items-center gap-4
              "
            >
              <div
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-full
                  border border-forest/20
                "
              >
                <MapPin
                  size={22}
                  strokeWidth={1.2}
                  className="text-[#947649]"
                />
              </div>

              <div>
                <p className="text-[10px] uppercase tracking-widest text-charcoal/60">
                  Discover the destination
                </p>

                <Link
                  href={`/destinations/${experience.destinationSlug}/`}
                  className="
                    group mt-1 inline-flex
                    items-center gap-3
                    font-serif text-2xl
                    text-forest
                    transition-colors
                    hover:text-[#947649]
                  "
                >
                  {experience.destination}

                  <ArrowUpRight
                    size={17}
                    strokeWidth={1.3}
                    className="
                      text-[#947649]
                      transition-transform
                      group-hover:-translate-y-1
                      group-hover:translate-x-1
                    "
                  />
                </Link>
              </div>
            </div>

            {/* EXPERIENCE PHOTOGRAPH */}

            <div
              className="
                relative mt-12
                aspect-[16/10]
                overflow-hidden
                bg-forest
              "
            >
              <Image
                src={
                  experience.gallery[1] ||
                  experience.image
                }
                alt={`Illustrative scenery for ${experience.title}`}
                fill
                sizes="(max-width: 1023px) 100vw, 60vw"
                className="object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />

              <div className="absolute bottom-6 left-6">
                <p className="font-serif text-2xl italic text-ivory">
                  Discover a different perspective.
                </p>
              </div>
            </div>

            
          </div>

          {/* ==================================
              RIGHT — EXPERIENCE INFORMATION
          ================================== */}

          <aside
            className="
              bg-forest p-7 text-ivory
              sm:p-10
              lg:sticky lg:top-32
            "
          >
            <div className="flex items-center justify-between">
              <p className="text-[10px] uppercase tracking-[0.2em] text-gold">
                Experience at a Glance
              </p>

              <Compass
                size={30}
                strokeWidth={1}
                className="text-gold"
              />
            </div>

            <h3 className="mt-6 font-serif text-4xl leading-tight">
              Know before

              <span className="block italic text-gold">
                you go.
              </span>
            </h3>

            <div className="mt-8">
              {information.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="
                      flex items-center gap-5
                      border-b border-white/10
                      py-5
                    "
                  >
                    <Icon
                      size={23}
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

            <Link
              href="/journeys/#bespoke-journeys"
              className="
                group mt-9 flex
                items-center justify-between gap-4
                bg-gold px-6 py-5
                text-[11px] font-semibold
                uppercase tracking-widest
                text-dark
                transition-colors
                hover:bg-ivory
              "
            >
              Plan This Experience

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

            <p className="mt-5 text-xs leading-relaxed text-ivory/55">
              Every experience can be personalised
              according to your interests and travel
              preferences.
            </p>
          </aside>
        </div>
      </Container>
    </section>
  );
}