"use client";

import { useMemo, useState } from "react";

import {
  ComposableMap,
  Geographies,
  Geography,
  Graticule,
  Marker,
  Line,
  ZoomableGroup,
} from "react-simple-maps";

import {
  ArrowUpRight,
  Compass,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Navigation,
  Globe2,
} from "lucide-react";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";

import Container from "../ui/Container";

import type { Tour } from "../../types/tour";

import {
  JOURNEY_MAP_CONFIG,
  getJourneyProjection,
  getDefaultJourneyView,
  clampJourneyZoom,
  formatCoordinates,
} from "../../config/journey-map";

import type {
  JourneyMapView,
} from "../../config/journey-map";

// ========================================
// COMPONENT PROPS
// ========================================

interface JourneyRouteProps {
  tour: Tour;
}

// ========================================
// MAIN COMPONENT
// ========================================

export default function JourneyRoute({
  tour,
}: JourneyRouteProps) {
  const reduceMotion = useReducedMotion();

  const route = tour.route;

  const [activeStop, setActiveStop] =
    useState(0);

  const [hoveredStop, setHoveredStop] =
    useState<number | null>(null);

  const [view, setView] =
    useState<JourneyMapView>(() =>
      getDefaultJourneyView(route)
    );

  // ======================================
  // AUTOMATIC MAP PROJECTION
  // ======================================

  const projection = useMemo(
    () => getJourneyProjection(route),
    [route]
  );

  const routeCoordinates = useMemo(
    () =>
      route.map(
        (location) => location.coordinates
      ),
    [route]
  );

  const selectedLocation =
    route[activeStop] ?? route[0];

  // ======================================
  // MAP CONTROLS
  // ======================================

  function zoomIn() {
    setView((previous) => ({
      ...previous,
      zoom: clampJourneyZoom(
        previous.zoom *
          JOURNEY_MAP_CONFIG.zoomStep
      ),
    }));
  }

  function zoomOut() {
    setView((previous) => ({
      ...previous,
      zoom: clampJourneyZoom(
        previous.zoom /
          JOURNEY_MAP_CONFIG.zoomStep
      ),
    }));
  }

  function resetMap() {
    setView(getDefaultJourneyView(route));
  }

  function selectStop(index: number) {
    setActiveStop(index);
  }

  function focusLocation(index: number) {
    const location = route[index];

    if (!location) {
      return;
    }

    setActiveStop(index);

    setView({
      center: location.coordinates,
      zoom: 2,
    });
  }

  if (route.length === 0) {
    return null;
  }

  return (
    <section
      id="journey-route"
      className="section-padding overflow-hidden bg-ivory text-forest"
    >
      <Container>

        {/* ==================================
            SECTION HEADER
        ================================== */}

        <div className="mb-14 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">

          <div>

            <div className="mb-6 flex items-center gap-4">

              <span className="h-px w-10 bg-[#8c7046]" />

              <p className="text-[10px] uppercase tracking-[0.25em] text-[#8c7046] md:text-xs">
                03 — Follow the Journey
              </p>

            </div>

            <h2 className="font-serif text-[clamp(3.5rem,7vw,7.5rem)] leading-[0.9] tracking-tight">

              Every mile.

              <span className="mt-2 block italic text-[#8c7046]">
                A new discovery.
              </span>

            </h2>

          </div>

          <p className="max-w-md font-serif text-xl italic leading-relaxed text-charcoal/65 md:text-2xl">

            Follow the landscapes, places and
            extraordinary encounters that
            connect your expedition.

          </p>

        </div>

        {/* ==================================
            MAIN MAP LAYOUT
        ================================== */}

        <div className="grid border border-forest/15 lg:grid-cols-[minmax(0,1.7fr)_minmax(300px,1fr)]">

          {/* ==================================
              LEFT — INTERACTIVE MAP
          ================================== */}

          <div className="min-w-0 bg-[#10251f] text-ivory">

            {/* Map Header */}

            <div className="flex items-center justify-between gap-5 border-b border-gold/15 px-5 py-6 md:px-8">

              <div>

                <p className="text-[9px] uppercase tracking-[0.2em] text-gold/70">

                  Terra & Trails — Expedition Atlas

                </p>

                <h3 className="mt-2 font-serif text-2xl md:text-3xl">

                  {tour.destination}

                  <span className="ml-2 italic text-gold">
                    Route
                  </span>

                </h3>

              </div>

              <Compass
                size={35}
                strokeWidth={0.9}
                className="shrink-0 text-gold"
              />

            </div>

            {/* ==================================
                MAP CANVAS
            ================================== */}

            <div className="relative isolate overflow-hidden">

              {/* Decorative Map Grid */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07]"
                style={{
                  backgroundImage:
                    "linear-gradient(#c5a574 1px, transparent 1px), linear-gradient(90deg, #c5a574 1px, transparent 1px)",
                  backgroundSize: "35px 35px",
                }}
              />

              <ComposableMap
                width={JOURNEY_MAP_CONFIG.width}
                height={JOURNEY_MAP_CONFIG.height}
                projection="geoMercator"
                projectionConfig={{
                  center: projection.center,
                  scale: projection.scale,
                }}
                className="block h-auto w-full"
                style={{
                  background: "transparent",
                }}
              >

                <ZoomableGroup
                  center={view.center}
                  zoom={view.zoom}
                  minZoom={JOURNEY_MAP_CONFIG.minZoom}
                  maxZoom={JOURNEY_MAP_CONFIG.maxZoom}

                  // Corrected TypeScript callback

                  onMoveEnd={(position) => {
                    setView((previous) => ({
                      center:
                        position.coordinates ??
                        previous.center,

                      zoom: clampJourneyZoom(
                        position.zoom ??
                          previous.zoom
                      ),
                    }));
                  }}
                >

                  {/* Geographical Grid */}

                  <Graticule
                    stroke={JOURNEY_MAP_CONFIG.colors.grid}
                    strokeWidth={0.3}
                    strokeOpacity={0.12}
                  />

                  {/* ==================================
                      GEOGRAPHICAL LAND
                  ================================== */}

                  <Geographies
                    geography={
                      JOURNEY_MAP_CONFIG.geographyUrl
                    }
                  >

                    {({ geographies }) =>
                      geographies.map((geo) => (

                        <Geography
                          key={geo.rsmKey}
                          geography={geo}
                          fill={
                            JOURNEY_MAP_CONFIG.colors.land
                          }
                          stroke={
                            JOURNEY_MAP_CONFIG.colors.border
                          }
                          strokeWidth={0.5}
                          vectorEffect="non-scaling-stroke"
                          className="journey-geography"
                          style={{
                            outline: "none",
                          }}
                        />

                      ))
                    }

                  </Geographies>

                  {/* ==================================
                      ROUTE CONNECTION GLOW
                  ================================== */}

                  {routeCoordinates.length > 1 && (

                    <Line
                      coordinates={routeCoordinates}
                      stroke="#c5a574"
                      strokeWidth={7}
                      strokeOpacity={0.09}
                      strokeLinecap="round"
                      fill="none"
                      vectorEffect="non-scaling-stroke"
                    />

                  )}

                  {/* ==================================
                      MAIN ROUTE CONNECTION
                  ================================== */}

                  {routeCoordinates.length > 1 && (

                    <Line
                      coordinates={routeCoordinates}
                      stroke="#c5a574"
                      strokeWidth={1.7}
                      strokeLinecap="round"
                      strokeDasharray="6 6"
                      fill="none"
                      vectorEffect="non-scaling-stroke"
                      className="journey-route-line"
                    />

                  )}

                  {/* ==================================
                      INTERACTIVE LOCATION MARKERS
                  ================================== */}

                  {route.map((location, index) => {

                    const isActive =
                      activeStop === index;

                    const isHovered =
                      hoveredStop === index;

                    const markerScale =
                      1 / view.zoom;

                    return (

                      <Marker
                        key={`${location.name}-${index}`}
                        coordinates={
                          location.coordinates
                        }
                      >

                        <g
                          transform={`scale(${markerScale})`}
                          role="button"
                          tabIndex={0}
                          aria-label={`Stop ${index + 1}: ${location.name}`}
                          aria-pressed={isActive}
                          onClick={() =>
                            selectStop(index)
                          }
                          onMouseEnter={() =>
                            setHoveredStop(index)
                          }
                          onMouseLeave={() =>
                            setHoveredStop(null)
                          }
                          onKeyDown={(event) => {

                            if (
                              event.key === "Enter" ||
                              event.key === " "
                            ) {
                              event.preventDefault();
                              selectStop(index);
                            }

                          }}
                          className="cursor-pointer outline-none"
                        >

                          {/* Larger Click Area */}

                          <circle
                            r={25}
                            fill="transparent"
                          />

                          {/* Active Marker Glow */}

                          {isActive && (

                            <circle
                              r={23}
                              fill="#c5a574"
                              fillOpacity={0.12}
                              className="journey-marker-pulse"
                            />

                          )}

                          {/* Outer Marker Ring */}

                          <circle
                            r={
                              isActive || isHovered
                                ? 18
                                : 15
                            }
                            fill="none"
                            stroke="#c5a574"
                            strokeWidth={0.8}
                            strokeOpacity={
                              isActive ? 0.9 : 0.4
                            }
                          />

                          {/* Main Marker */}

                          <circle
                            r={11}
                            fill={
                              isActive
                                ? "#f5f1e8"
                                : "#c5a574"
                            }
                            stroke="#10251f"
                            strokeWidth={1.5}
                          />

                          {/* Marker Number */}

                          <text
                            textAnchor="middle"
                            dominantBaseline="central"
                            fontSize={9}
                            fontWeight={700}
                            fill="#10251f"
                            pointerEvents="none"
                          >

                            {String(index + 1).padStart(
                              2,
                              "0"
                            )}

                          </text>

                          {/* Active Location Label */}

                          {(isActive || isHovered) && (

                            <text
                              y={-29}
                              textAnchor="middle"
                              fill="#f5f1e8"
                              stroke="#10251f"
                              strokeWidth={4}
                              paintOrder="stroke"
                              strokeLinejoin="round"
                              fontSize={12}
                              fontWeight={500}
                              pointerEvents="none"
                            >

                              {location.name}

                            </text>

                          )}

                        </g>

                      </Marker>

                    );

                  })}

                </ZoomableGroup>

              </ComposableMap>

              {/* ==================================
                  MAP ZOOM CONTROLS
              ================================== */}

              <div className="absolute bottom-5 right-5 flex flex-col border border-gold/25 bg-[#10251f]/95">

                <button
                  type="button"
                  aria-label="Zoom in"
                  title="Zoom in"
                  onClick={zoomIn}
                  disabled={
                    view.zoom >=
                    JOURNEY_MAP_CONFIG.maxZoom
                  }
                  className="flex h-11 w-11 items-center justify-center border-b border-gold/20 text-gold transition-colors hover:bg-gold hover:text-dark disabled:cursor-not-allowed disabled:opacity-30"
                >

                  <Plus
                    size={19}
                    strokeWidth={1.5}
                  />

                </button>

                <button
                  type="button"
                  aria-label="Zoom out"
                  title="Zoom out"
                  onClick={zoomOut}
                  disabled={
                    view.zoom <=
                    JOURNEY_MAP_CONFIG.minZoom
                  }
                  className="flex h-11 w-11 items-center justify-center border-b border-gold/20 text-gold transition-colors hover:bg-gold hover:text-dark disabled:cursor-not-allowed disabled:opacity-30"
                >

                  <Minus
                    size={19}
                    strokeWidth={1.5}
                  />

                </button>

                <button
                  type="button"
                  aria-label="Reset map"
                  title="Reset map"
                  onClick={resetMap}
                  className="flex h-11 w-11 items-center justify-center text-gold transition-colors hover:bg-gold hover:text-dark"
                >

                  <RotateCcw
                    size={17}
                    strokeWidth={1.5}
                  />

                </button>

              </div>

              {/* Map Interaction Hint */}

              <div className="pointer-events-none absolute bottom-5 left-5 hidden items-center gap-2 bg-[#10251f]/80 px-3 py-2 sm:flex">

                <Navigation
                  size={12}
                  strokeWidth={1.3}
                  className="text-gold"
                />

                <p className="text-[9px] uppercase tracking-wider text-ivory/50">

                  Drag to explore

                </p>

              </div>

            </div>

            {/* ==================================
                MAP FOOTER
            ================================== */}

            <div className="flex flex-wrap items-center justify-between gap-5 border-t border-gold/15 px-5 py-5 md:px-8">

              <div className="flex items-center gap-3">

                <span className="h-2 w-2 rounded-full bg-gold" />

                <p className="text-[10px] uppercase tracking-[0.15em] text-ivory/60">

                  {String(route.length).padStart(
                    2,
                    "0"
                  )} Expedition Stops

                </p>

              </div>

              <div className="flex items-center gap-3">

                <span className="w-7 border-t border-dashed border-gold" />

                <p className="text-[9px] uppercase tracking-wider text-ivory/45">

                  Indicative Route

                </p>

              </div>

            </div>

            {/* ==================================
                SELECTED LOCATION INFORMATION
            ================================== */}

            <div
              aria-live="polite"
              className="border-t border-gold/15 bg-forest px-5 py-7 md:px-8"
            >

              <AnimatePresence mode="wait">

                <motion.div
                  key={activeStop}
                  initial={{
                    opacity: 0,
                    y: reduceMotion ? 0 : 8,
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                  }}
                  exit={{
                    opacity: 0,
                    y: reduceMotion ? 0 : -8,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.25,
                  }}
                  className="flex flex-wrap items-center justify-between gap-5"
                >

                  <div className="flex items-center gap-4">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-gold/30">

                      <MapPin
                        size={26}
                        strokeWidth={1.2}
                        className="text-gold"
                      />

                    </div>

                    <div>

                      <p className="text-[9px] uppercase tracking-[0.2em] text-gold">

                        Selected Location

                      </p>

                      <h4 className="mt-1 font-serif text-2xl md:text-3xl">

                        {selectedLocation.name}

                      </h4>

                      <p className="mt-1 text-[10px] tracking-wider text-ivory/40">

                        {formatCoordinates(
                          selectedLocation.coordinates
                        )}

                      </p>

                    </div>

                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      focusLocation(activeStop)
                    }
                    className="inline-flex items-center gap-3 border-b border-gold/40 pb-2 text-[10px] uppercase tracking-wider text-gold transition-colors hover:text-ivory"
                  >

                    Focus Location

                    <ArrowUpRight size={15} />

                  </button>

                </motion.div>

              </AnimatePresence>

            </div>

          </div>

          {/* ==================================
              RIGHT — ROUTE STOPS
          ================================== */}

          <div className="min-w-0 bg-[#ede8de] p-6 md:p-9">

            <div className="mb-8">

              <div className="mb-4 flex items-center gap-3">

                <Globe2
                  size={19}
                  strokeWidth={1.2}
                  className="text-[#8c7046]"
                />

                <p className="text-[10px] uppercase tracking-[0.2em] text-[#8c7046]">

                  The Route

                </p>

              </div>

              <h3 className="font-serif text-4xl leading-none md:text-5xl">

                Places that

                <span className="mt-1 block italic">

                  shape the journey.

                </span>

              </h3>

              <p className="mt-5 text-sm leading-relaxed text-charcoal/60">

                Explore the key destinations
                along your expedition. Select
                a location to discover its
                position on the map.

              </p>

            </div>

            {/* ==================================
                ROUTE STOP LIST
            ================================== */}

            <div className="relative">

              {route.map((location, index) => {

                const isActive =
                  activeStop === index;

                const isFirst =
                  index === 0;

                const isLast =
                  index === route.length - 1;

                return (

                  <div
                    key={`${location.name}-${index}`}
                    className="relative pb-4 last:pb-0"
                  >

                    {/* Vertical Connecting Line */}

                    {!isLast && (

                      <div
                        aria-hidden="true"
                        className="absolute bottom-0 left-[22px] top-11 w-px bg-[#8c7046]/25"
                      />

                    )}

                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() =>
                        selectStop(index)
                      }
                      onMouseEnter={() =>
                        setHoveredStop(index)
                      }
                      onMouseLeave={() =>
                        setHoveredStop(null)
                      }
                      className={`group relative flex w-full items-start gap-4 border p-4 text-left transition-all duration-300 ${
                        isActive
                          ? "border-[#8c7046]/50 bg-ivory"
                          : "border-transparent hover:border-forest/15 hover:bg-ivory/50"
                      }`}
                    >

                      {/* Stop Number */}

                      <div
                        className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-serif text-xl transition-colors ${
                          isActive
                            ? "border-forest bg-forest text-gold"
                            : "border-[#8c7046]/40 bg-[#ede8de] text-[#8c7046]"
                        }`}
                      >

                        {String(index + 1).padStart(
                          2,
                          "0"
                        )}

                      </div>

                      {/* Stop Information */}

                      <div className="min-w-0 flex-1">

                        <p className="text-[9px] uppercase tracking-[0.15em] text-[#8c7046]">

                          {isFirst
                            ? "Journey Begins"
                            : isLast
                              ? "Final Mapped Stop"
                              : `Expedition Stop ${index + 1}`}

                        </p>

                        <h4 className="mt-1 font-serif text-2xl leading-tight">

                          {location.name}

                        </h4>

                        {isActive && (

                          <motion.div
                            initial={{
                              opacity: 0,
                            }}
                            animate={{
                              opacity: 1,
                            }}
                            transition={{
                              duration: reduceMotion
                                ? 0
                                : 0.3,
                            }}
                          >

                            <p className="mt-3 text-[10px] tracking-wider text-charcoal/50">

                              {formatCoordinates(
                                location.coordinates
                              )}

                            </p>

                            {location.description && (

                              <p className="mt-3 text-sm leading-relaxed text-charcoal/65">

                                {location.description}

                              </p>

                            )}

                          </motion.div>

                        )}

                      </div>

                      <ArrowUpRight
                        size={17}
                        strokeWidth={1.4}
                        className={`mt-1 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 ${
                          isActive
                            ? "text-[#8c7046]"
                            : "text-forest/30"
                        }`}
                      />

                    </button>

                  </div>

                );

              })}

            </div>

            {/* ==================================
                ROUTE SUMMARY
            ================================== */}

            <div className="mt-10 grid grid-cols-2 border-t border-forest/15 pt-7">

              <div className="border-r border-forest/15 pr-5">

                <p className="text-[9px] uppercase tracking-wider text-charcoal/50">

                  Destinations

                </p>

                <p className="mt-2 font-serif text-5xl text-forest">

                  {String(route.length).padStart(
                    2,
                    "0"
                  )}

                </p>

              </div>

              <div className="pl-5">

                <p className="text-[9px] uppercase tracking-wider text-charcoal/50">

                  Journey Days

                </p>

                <p className="mt-2 font-serif text-5xl text-forest">

                  {String(tour.duration).padStart(
                    2,
                    "0"
                  )}

                </p>

              </div>

            </div>

          </div>

        </div>

        {/* ==================================
            MAP DISCLAIMER
        ================================== */}

        <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

          <p className="max-w-2xl text-[11px] leading-relaxed text-charcoal/50">

            The map illustrates key expedition
            locations and their general sequence.
            Connecting lines do not represent exact
            roads, flight paths, trekking trails
            or return transfers.

          </p>

          <p className="shrink-0 text-[9px] uppercase tracking-[0.15em] text-[#8c7046]">

            Terra & Trails — Journey Atlas

          </p>

        </div>

      </Container>
    </section>
  );
}