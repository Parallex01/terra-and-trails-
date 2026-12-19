"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import {
  Compass,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

import { siteConfig } from "../../config/site";
import { cn } from "../../lib/utils";

import Container from "../ui/Container";

// ========================================
// PLAN YOUR JOURNEY LINK
// ========================================

const JOURNEY_PLANNER_URL =
  "/journeys/#bespoke-journeys";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  // ========================================
  // SCROLL BEHAVIOUR
  // ========================================

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener(
        "scroll",
        handleScroll
      );
    };
  }, []);

  // ========================================
  // CLOSE MENU WITH ESCAPE
  // ========================================

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50",
        "transition-all duration-500",
        scrolled || menuOpen
          ? "bg-dark/95 shadow-lg backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <Container>
        <div
          className={cn(
            "flex items-center justify-between gap-5",
            "transition-all duration-500",
            scrolled ? "py-4" : "py-6",
            !scrolled &&
              "border-b border-white/15"
          )}
        >

          {/* ==================================
              BRAND LOGO
          ================================== */}

          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group flex shrink-0 items-center gap-3 text-ivory"
          >
            <Compass
              size={40}
              strokeWidth={1}
              className="text-gold transition-transform duration-700 group-hover:rotate-45"
            />

            <div>
              <span className="block font-serif text-xl leading-none tracking-[0.08em] sm:text-2xl">
                TERRA & TRAILS
              </span>

              <span className="mt-2 block text-[8px] uppercase tracking-[0.25em] text-white/75 sm:text-[9px]">
                Extraordinary Journeys
              </span>
            </div>
          </Link>

          {/* ==================================
              DESKTOP NAVIGATION
          ================================== */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-6 xl:flex 2xl:gap-9"
          >
            {siteConfig.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="
                  group relative
                  whitespace-nowrap py-2
                  text-[15px] font-medium
                  tracking-[0.02em]
                  text-ivory/90
                  transition-colors duration-300
                  hover:text-gold
                  2xl:text-base
                "
              >
                {item.label}

                <span
                  className="
                    absolute bottom-0 left-0
                    h-px w-0 bg-gold
                    transition-all duration-300
                    group-hover:w-full
                  "
                />
              </Link>
            ))}
          </nav>

          {/* ==================================
              DESKTOP PLAN YOUR JOURNEY
          ================================== */}

          <Link
            href={JOURNEY_PLANNER_URL}
            className="
              group hidden shrink-0 items-center gap-3
              whitespace-nowrap
              border border-gold/70
              px-5 py-3.5
              text-xs font-semibold
              uppercase tracking-[0.12em]
              text-gold
              transition-all duration-300
              hover:bg-gold hover:text-dark
              xl:inline-flex
              2xl:px-6
            "
          >
            Plan Your Journey

            <ArrowUpRight
              size={18}
              strokeWidth={1.5}
              className="
                transition-transform duration-300
                group-hover:-translate-y-0.5
                group-hover:translate-x-0.5
              "
            />
          </Link>

          {/* ==================================
              MOBILE MENU TOGGLE
          ================================== */}

          <button
            type="button"
            aria-label={
              menuOpen ? "Close menu" : "Open menu"
            }
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() =>
              setMenuOpen((previous) => !previous)
            }
            className="
              flex h-11 w-11 shrink-0
              items-center justify-center
              border border-white/25
              text-ivory
              transition-colors duration-300
              hover:border-gold hover:text-gold
              xl:hidden
            "
          >
            {menuOpen ? (
              <X size={24} strokeWidth={1.5} />
            ) : (
              <Menu size={24} strokeWidth={1.5} />
            )}
          </button>
        </div>
      </Container>

      {/* ======================================
          MOBILE NAVIGATION
      ====================================== */}

      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="
            absolute inset-x-0 top-full
            max-h-[80dvh] overflow-y-auto
            border-t border-white/10
            bg-dark px-6 py-8 text-ivory
            xl:hidden
          "
        >
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-gold">
            Discover our world
          </p>

          {siteConfig.navigation.map(
            (item, index) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="
                  group flex items-center justify-between
                  border-b border-white/10 py-5
                "
              >
                <div className="flex items-center gap-5">
                  <span className="text-xs text-gold">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="font-serif text-3xl transition-colors duration-300 group-hover:text-gold">
                    {item.label}
                  </span>
                </div>

                <ArrowUpRight
                  size={20}
                  strokeWidth={1}
                  className="text-gold"
                />
              </Link>
            )
          )}

          {/* ==================================
              MOBILE PLAN YOUR JOURNEY
          ================================== */}

          <Link
            href={JOURNEY_PLANNER_URL}
            onClick={() => setMenuOpen(false)}
            className="
              mt-8 flex items-center justify-center gap-4
              bg-gold px-6 py-4
              text-[13px] font-semibold
              uppercase tracking-widest
              text-dark
              transition-colors duration-300
              hover:bg-[#d9ba89]
            "
          >
            Plan Your Journey

            <ArrowUpRight size={18} />
          </Link>
        </nav>
      )}
    </header>
  );
}