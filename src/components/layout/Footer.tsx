"use client";

import Link from "next/link";

import {
  Compass,
  ArrowUpRight,
  ArrowUp,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

import Container from "../ui/Container";

import { siteConfig } from "../../config/site";

// ========================================
// SOCIAL MEDIA ICONS
// ========================================

function InstagramIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="20"
        height="20"
        rx="5"
      />

      <circle cx="12" cy="12" r="4" />

      <circle
        cx="17.5"
        cy="6.5"
        r="1"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M14 21v-8h3l.5-4H14V7c0-1.2.4-2 2-2h2V1.5C17.2 1.2 16 1 14.5 1 11.2 1 9 3 9 6.7V9H6v4h3v8h5Z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect
        x="2"
        y="5"
        width="20"
        height="14"
        rx="4"
      />

      <path
        d="M10 9L16 12L10 15Z"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  );
}

// ========================================
// FOOTER NAVIGATION
// ========================================

const exploreLinks = [
  {
    label: "Destinations",
    href: "/destinations/",
  },
  {
    label: "Signature Journeys",
    href: "/journeys/",
  },
  {
    label: "Experiences",
    href: "/#experiences",
  },
  {
    label: "Luxury Stays",
    href: "/stays/",
  },
];

const destinationLinks = [
  {
    label: "Tanzania",
    href: "/destinations/tanzania/",
  },
  {
    label: "Bali",
    href: "/destinations/bali/",
  },
  {
    label: "Switzerland",
    href: "/destinations/switzerland/",
  },
  {
    label: "Maldives",
    href: "/destinations/maldives/",
  },
  {
    label: "Iceland",
    href: "/destinations/iceland/",
  },
];

const discoverLinks = [
  {
    label: "Our Story",
    href: "/#brand-intro",
  },
  {
    label: "Travel Philosophy",
    href: "/#brand-intro",
  },
  {
    label: "Plan Your Journey",
    href: "/journeys/#bespoke-journeys",
  },
];

// ========================================
// SOCIAL MEDIA LINKS
// ========================================

const socialLinks = [
  {
    label: "Instagram",
    href: siteConfig.socialLinks.instagram,
    icon: InstagramIcon,
  },
  {
    label: "Facebook",
    href: siteConfig.socialLinks.facebook,
    icon: FacebookIcon,
  },
  {
    label: "YouTube",
    href: siteConfig.socialLinks.youtube,
    icon: YoutubeIcon,
  },
];

// ========================================
// FOOTER LINK GROUP
// ========================================

interface FooterLinkGroupProps {
  title: string;

  links: {
    label: string;
    href: string;
  }[];
}

function FooterLinkGroup({
  title,
  links,
}: FooterLinkGroupProps) {
  return (
    <div>

      <h3 className="mb-7 font-sans text-xs font-semibold uppercase tracking-[0.2em] text-gold">

        {title}

      </h3>

      <ul className="space-y-4">

        {links.map((link) => (

          <li key={link.label}>

            <Link
              href={link.href}
              className="group inline-flex items-center gap-2 text-sm text-ivory/60 transition-colors duration-300 hover:text-gold"
            >

              {link.label}

              <ArrowUpRight
                size={12}
                className="-translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
              />

            </Link>

          </li>

        ))}

      </ul>

    </div>
  );
}

// ========================================
// MAIN FOOTER
// ========================================

export default function Footer() {

  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
        ? "instant"
        : "smooth",
    });
  }

  const availableSocialLinks = socialLinks.filter(
    (social) => social.href.trim() !== ""
  );

  return (

    <footer className="relative isolate overflow-hidden bg-[#101412] text-ivory">

      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[600px] w-[600px] rounded-full bg-forest/30 blur-[150px]"
      />

      <Container>

        

        {/* ==================================
            MAIN FOOTER CONTENT
        ================================== */}

<div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:gap-10 lg:py-14">

          {/* Brand Information */}

          <div>

            <Link
              href="/"
              aria-label="Terra and Trails homepage"
              className="group inline-flex items-center gap-4"
            >

              <Compass
                size={44}
                strokeWidth={1}
                className="shrink-0 text-gold transition-transform duration-700 group-hover:rotate-45"
              />

              <div>

                <p className="font-serif text-2xl tracking-[0.08em] text-ivory">

                  TERRA & TRAILS

                </p>

                <p className="mt-1 text-[8px] uppercase tracking-[0.25em] text-ivory/50">

                  Extraordinary Journeys

                </p>

              </div>

            </Link>

            <p className="mt-7 max-w-xs font-serif text-xl italic leading-relaxed text-ivory/60">

              For the curious. The adventurous.
              And those who believe the world is
              meant to be explored.

            </p>

            {/* ==================================
                CONTACT DETAILS
            ================================== */}

            <div className="mt-7 space-y-4">

              {siteConfig.contact.email && (

                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="flex items-center gap-3 text-sm text-ivory/60 transition-colors hover:text-gold"
                >

                  <Mail
                    size={16}
                    strokeWidth={1.4}
                    className="text-gold"
                  />

                  {siteConfig.contact.email}

                </a>

              )}

              {siteConfig.contact.phone && (

                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="flex items-center gap-3 text-sm text-ivory/60 transition-colors hover:text-gold"
                >

                  <Phone
                    size={16}
                    strokeWidth={1.4}
                    className="text-gold"
                  />

                  {siteConfig.contact.phone}

                </a>

              )}

              {siteConfig.contact.address && (

                <div className="flex items-start gap-3 text-sm text-ivory/60">

                  <MapPin
                    size={16}
                    strokeWidth={1.4}
                    className="shrink-0 text-gold"
                  />

                  {siteConfig.contact.address}

                </div>

              )}

            </div>

            {/* ==================================
                SOCIAL MEDIA
            ================================== */}

            {availableSocialLinks.length > 0 && (

              <div className="mt-7 flex items-center gap-3">

                {availableSocialLinks.map((social) => {

                  const Icon = social.icon;

                  return (

                    <a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/25 text-gold transition-all duration-300 hover:border-gold hover:bg-gold hover:text-dark"
                    >

                      <Icon />

                    </a>

                  );

                })}

              </div>

            )}

          </div>

          {/* Explore Links */}

          <FooterLinkGroup
            title="Explore"
            links={exploreLinks}
          />

          {/* Destination Links */}

          <FooterLinkGroup
            title="Destinations"
            links={destinationLinks}
          />

          {/* Discover Links */}

          <FooterLinkGroup
            title="Discover"
            links={discoverLinks}
          />

        </div>

        

        {/* ==================================
            FOOTER BOTTOM BAR
        ================================== */}

        <div className="flex flex-col items-center justify-between gap-5 border-t border-gold/15 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-[11px] tracking-wider text-ivory/40">

            © 2026 Terra & Trails. All rights reserved.

          </p>

          <p className="hidden font-serif text-sm italic text-ivory/40 lg:block">

            Travel beyond the ordinary.

          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-center gap-3 text-[10px] uppercase tracking-[0.15em] text-ivory/60 transition-colors hover:text-gold"
          >

            Back to top

            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/25 text-gold transition-colors group-hover:bg-gold group-hover:text-dark">

              <ArrowUp
                size={16}
                strokeWidth={1.4}
              />

            </span>

          </button>

        </div>

      </Container>

    </footer>

  );
}