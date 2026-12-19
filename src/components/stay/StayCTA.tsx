import Image from "next/image";
import Link from "next/link";

import {
  ArrowUpRight,
  Compass,
} from "lucide-react";

import Container from "../ui/Container";

import {
  accommodationImages,
} from "../../config/accommodation-images";

export default function StayCTA() {

  return (

    <section className="relative isolate overflow-hidden bg-forest text-ivory">

      {/* Background */}

      <div className="absolute inset-0 -z-20">

        <Image
          src={accommodationImages.bali.villa}
          alt="Illustrative private villa retreat"
          fill
          sizes="100vw"
          className="object-cover"
        />

      </div>

      <div className="absolute inset-0 -z-10 bg-forest/85" />

      <Container className="section-padding">

        <div className="mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-gold/40">

            <Compass
              size={36}
              strokeWidth={1}
              className="text-gold"
            />

          </div>

          <p className="mb-6 text-[10px] uppercase tracking-[0.25em] text-gold">

            02 — Entirely Personal

          </p>

          <h2 className="font-serif text-[clamp(3.5rem,7vw,7rem)] leading-[0.9]">

            Somewhere extraordinary.

            <span className="mt-3 block italic text-gold">

              Somewhere yours.

            </span>

          </h2>

          <p className="mx-auto mt-8 max-w-xl text-sm leading-loose text-ivory/70">

            Whether you dream of a secluded
            island, a private mountain retreat
            or an unforgettable wilderness
            experience, let us help you
            discover accommodation that
            reflects your way of travelling.

          </p>

          <Link
            href="/journeys/#bespoke-journeys"
            className="group mt-10 inline-flex items-center gap-5 bg-gold px-8 py-5 text-[10px] font-semibold uppercase tracking-widest text-dark transition-colors hover:bg-ivory"
          >

            Personalise Your Stay

            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />

          </Link>

        </div>

      </Container>

    </section>

  );
}