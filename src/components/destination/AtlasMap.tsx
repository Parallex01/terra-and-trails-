"use client";

import { useState } from "react";

import {
  ComposableMap,
  Geographies,
  Geography,
  Graticule,
  Marker,
  ZoomableGroup,
} from "react-simple-maps";

import {
  Compass,
  Plus,
  Minus,
  RotateCcw,
  Globe2,
} from "lucide-react";

import {
  ATLAS_CONFIG,
  ATLAS_COLORS,
  ATLAS_MARKER_CONFIG,
  ATLAS_CONTENT,
  clampAtlasZoom,
  getDefaultAtlasView,
  getMarkerLabelOffset,
} from "../../config/atlas";

import type { AtlasView } from "../../config/atlas";

import type {
  Destination,
} from "../../types/destination";

// ========================================
// COMPONENT PROPERTIES
// ========================================

interface AtlasMapProps {
  destinations: Destination[];

  activeDestination: Destination | null;

  view: AtlasView;

  onViewChange: (view: AtlasView) => void;

  onDestinationSelect: (
    destination: Destination
  ) => void;
}

// ========================================
// MAIN COMPONENT
// ========================================

export default function AtlasMap({
  destinations,
  activeDestination,
  view,
  onViewChange,
  onDestinationSelect,
}: AtlasMapProps) {
  const [hoveredDestination, setHoveredDestination] =
    useState<number | null>(null);

  // ======================================
  // MAP CONTROLS
  // ======================================

  function handleZoomIn() {
    onViewChange({
      ...view,
      zoom: clampAtlasZoom(
        view.zoom * ATLAS_CONFIG.zoomStep
      ),
    });
  }

  function handleZoomOut() {
    onViewChange({
      ...view,
      zoom: clampAtlasZoom(
        view.zoom / ATLAS_CONFIG.zoomStep
      ),
    });
  }

  function handleReset() {
    onViewChange(getDefaultAtlasView());
  }

  function handleMoveEnd(position: {
    coordinates?: [number, number];
    zoom?: number;
  }) {
    onViewChange({
      center: position.coordinates ?? view.center,

      zoom: clampAtlasZoom(
        position.zoom ?? view.zoom
      ),
    });
  }

  // ======================================
  // RENDER
  // ======================================

  return (
    <div className="relative isolate overflow-hidden border border-gold/20 bg-[#142e29]">

      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            radial-gradient(
              ellipse at center,
              rgba(197,165,116,0.045),
              transparent 70%
            )
          `,
        }}
      />

      {/* ==================================
          TOP MAP INFORMATION
      ================================== */}

      <div className="absolute left-4 top-5 z-20 sm:left-7 sm:top-7">

        <div className="flex items-center gap-3">

          <Globe2
            size={18}
            strokeWidth={1.2}
            className="text-gold"
          />

          <div>

            <p className="text-[9px] font-medium uppercase tracking-[0.25em] text-gold sm:text-[10px]">
              The Explorer&apos;s Atlas
            </p>

            <p className="mt-1 hidden text-[10px] tracking-wider text-ivory/40 sm:block">
              Geographic Edition — Vol. 01
            </p>

          </div>

        </div>

      </div>

      {/* ==================================
          COORDINATE DISPLAY
      ================================== */}

      <div className="absolute right-5 top-5 z-20 hidden text-right sm:block">

        <p className="text-[9px] uppercase tracking-[0.2em] text-ivory/40">
          Selected Location
        </p>

        <p className="mt-2 font-mono text-xs tracking-wider text-gold">
          {activeDestination?.coordinateLabel ??
            "GLOBAL VIEW"}
        </p>

      </div>

      {/* ==================================
          DECORATIVE COMPASS
      ================================== */}

      {ATLAS_CONFIG.showCompass && (
        <div className="pointer-events-none absolute left-6 top-1/2 z-10 hidden -translate-y-1/2 lg:block">

          <div className="relative flex h-24 w-24 items-center justify-center">

            <span className="absolute top-0 text-[10px] text-gold">
              N
            </span>

            <span className="absolute bottom-0 text-[10px] text-gold/60">
              S
            </span>

            <span className="absolute left-0 text-[10px] text-gold/60">
              W
            </span>

            <span className="absolute right-0 text-[10px] text-gold/60">
              E
            </span>

            <div className="flex h-16 w-16 items-center justify-center rounded-full border border-gold/20">

              <Compass
                size={48}
                strokeWidth={0.7}
                className="text-gold/70"
              />

            </div>

          </div>

        </div>
      )}

      {/* ==================================
          INTERACTIVE WORLD MAP
      ================================== */}

      <div className="relative w-full overflow-hidden pt-16 sm:pt-10">

        <ComposableMap
          projection="geoEqualEarth"
          projectionConfig={
            ATLAS_CONFIG.projectionConfig
          }
          width={ATLAS_CONFIG.width}
          height={ATLAS_CONFIG.height}
          className="h-auto min-h-[320px] w-full outline-none sm:min-h-[420px] lg:min-h-[500px]"
          style={{
            backgroundColor: "transparent",
          }}
        >

          <ZoomableGroup
            center={view.center}
            zoom={view.zoom}
            minZoom={ATLAS_CONFIG.minZoom}
            maxZoom={ATLAS_CONFIG.maxZoom}
            onMoveEnd={handleMoveEnd}
          >

            {/* Geographic Grid Lines */}

            {ATLAS_CONFIG.showGraticule && (
              <Graticule
                stroke={ATLAS_COLORS.graticule}
                strokeWidth={0.6}
                step={[15, 15]}
              />
            )}

            {/* ==================================
                COUNTRY BOUNDARIES
            ================================== */}

            <Geographies
              geography={ATLAS_CONFIG.geographyUrl}
            >
              {({ geographies }) =>
                geographies.map((geo) => (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={ATLAS_COLORS.land}
                    stroke={
                      ATLAS_CONFIG.showCountryBorders
                        ? ATLAS_COLORS.border
                        : "transparent"
                    }
                    strokeWidth={0.45}
                    style={{
                      outline: "none",
                      transition: "fill 0.25s ease",
                    }}
                    onMouseEnter={(event) => {
                      event.currentTarget.style.fill =
                        ATLAS_COLORS.landHover;
                    }}
                    onMouseLeave={(event) => {
                      event.currentTarget.style.fill =
                        ATLAS_COLORS.land;
                    }}
                    onMouseDown={(event) => {
                      event.currentTarget.style.fill =
                        ATLAS_COLORS.landActive;
                    }}
                    onMouseUp={(event) => {
                      event.currentTarget.style.fill =
                        ATLAS_COLORS.landHover;
                    }}
                  />
                ))
              }
            </Geographies>

            {/* ==================================
                DESTINATION MARKERS
            ================================== */}

            {destinations.map((destination) => {
              if (!destination.coordinates) {
                return null;
              }

              const isActive =
                activeDestination?.id ===
                destination.id;

              const isHovered =
                hoveredDestination ===
                destination.id;

              const [offsetX, offsetY] =
                getMarkerLabelOffset(
                  destination.slug
                );

              return (
                <Marker
                  key={destination.id}
                  coordinates={
                    destination.coordinates
                  }
                >

                  <g
                    role="button"
                    tabIndex={0}
                    aria-label={`Explore ${destination.name}`}
                    aria-pressed={isActive}
                    className="cursor-pointer"
                    onClick={() =>
                      onDestinationSelect(destination)
                    }
                    onKeyDown={(event) => {
                      if (
                        event.key === "Enter" ||
                        event.key === " "
                      ) {
                        event.preventDefault();

                        onDestinationSelect(
                          destination
                        );
                      }
                    }}
                    onMouseEnter={() =>
                      setHoveredDestination(
                        destination.id
                      )
                    }
                    onMouseLeave={() =>
                      setHoveredDestination(null)
                    }
                    onFocus={() =>
                      setHoveredDestination(
                        destination.id
                      )
                    }
                    onBlur={() =>
                      setHoveredDestination(null)
                    }
                  >

                    {/* Interactive Hit Area */}

                    <circle
                      r={
                        ATLAS_MARKER_CONFIG.hitRadius /
                        view.zoom
                      }
                      fill="transparent"
                    />

                    {/* Active Marker Glow */}

                    {isActive && (
                      <circle
                        r={18 / view.zoom}
                        fill={ATLAS_COLORS.markerGlow}
                        className="atlas-marker-glow"
                        pointerEvents="none"
                      />
                    )}

                    {/* Outer Ring */}

                    <circle
                      r={
                        (isActive
                          ? ATLAS_MARKER_CONFIG.activeRingRadius
                          : ATLAS_MARKER_CONFIG.ringRadius) /
                        view.zoom
                      }
                      fill="none"
                      stroke={ATLAS_COLORS.markerRing}
                      strokeWidth={0.8 / view.zoom}
                      opacity={
                        isActive || isHovered
                          ? 1
                          : 0.55
                      }
                      pointerEvents="none"
                    />

                    {/* Central Marker */}

                    <circle
                      r={
                        (isActive
                          ? ATLAS_MARKER_CONFIG.activeRadius
                          : isHovered
                            ? ATLAS_MARKER_CONFIG.hoverRadius
                            : ATLAS_MARKER_CONFIG.radius) /
                        view.zoom
                      }
                      fill={
                        isActive
                          ? ATLAS_COLORS.markerActive
                          : isHovered
                            ? ATLAS_COLORS.markerHover
                            : ATLAS_COLORS.marker
                      }
                      stroke={ATLAS_COLORS.background}
                      strokeWidth={1.2 / view.zoom}
                      pointerEvents="none"
                    />

                    {/* Destination Label */}

                    {ATLAS_CONFIG.showMarkerLabels &&
                      (isActive ||
                        isHovered ||
                        view.zoom >= 2) && (
                        <text
                          x={offsetX / view.zoom}
                          y={offsetY / view.zoom}
                          textAnchor={
                            offsetX < 0
                              ? "end"
                              : "start"
                          }
                          fill={
                            isActive
                              ? ATLAS_COLORS.goldLight
                              : ATLAS_COLORS.ivory
                          }
                          fontSize={
                            ATLAS_MARKER_CONFIG.labelFontSize /
                            view.zoom
                          }
                          fontWeight={
                            isActive ? 600 : 400
                          }
                          letterSpacing={
                            0.5 / view.zoom
                          }
                          stroke={
                            ATLAS_COLORS.background
                          }
                          strokeWidth={3 / view.zoom}
                          strokeLinejoin="round"
                          paintOrder="stroke"
                          pointerEvents="none"
                        >
                          {destination.mapLabel ??
                            destination.name}
                        </text>
                      )}

                    <title>
                      {destination.name}
                    </title>

                  </g>

                </Marker>
              );
            })}

          </ZoomableGroup>

        </ComposableMap>

      </div>

      {/* ==================================
          MAP ZOOM CONTROLS
      ================================== */}

      <div className="absolute bottom-24 right-4 z-20 flex flex-col border border-gold/25 bg-[#10251f]/95 sm:right-7">

        {/* Zoom In */}

        <button
          type="button"
          onClick={handleZoomIn}
          disabled={
            view.zoom >= ATLAS_CONFIG.maxZoom
          }
          aria-label="Zoom in"
          title="Zoom in"
          className="flex h-10 w-10 items-center justify-center text-gold transition-colors hover:bg-gold hover:text-dark disabled:cursor-not-allowed disabled:opacity-30 sm:h-12 sm:w-12"
        >
          <Plus
            size={19}
            strokeWidth={1.5}
          />
        </button>

        <div className="h-px bg-gold/20" />

        {/* Zoom Out */}

        <button
          type="button"
          onClick={handleZoomOut}
          disabled={
            view.zoom <= ATLAS_CONFIG.minZoom
          }
          aria-label="Zoom out"
          title="Zoom out"
          className="flex h-10 w-10 items-center justify-center text-gold transition-colors hover:bg-gold hover:text-dark disabled:cursor-not-allowed disabled:opacity-30 sm:h-12 sm:w-12"
        >
          <Minus
            size={19}
            strokeWidth={1.5}
          />
        </button>

        <div className="h-px bg-gold/20" />

        {/* Reset Map */}

        <button
          type="button"
          onClick={handleReset}
          aria-label="Reset map"
          title="Reset map"
          className="flex h-10 w-10 items-center justify-center text-gold transition-colors hover:bg-gold hover:text-dark sm:h-12 sm:w-12"
        >
          <RotateCcw
            size={17}
            strokeWidth={1.5}
          />
        </button>

      </div>

      {/* ==================================
          MAP FOOTER
      ================================== */}

      <div className="relative z-20 flex flex-col gap-4 border-t border-gold/15 bg-[#10251f]/80 px-5 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">

        {/* Map Legend */}

        <div className="flex items-center gap-3">

          <div className="relative flex h-5 w-5 items-center justify-center">

            <div className="absolute h-5 w-5 rounded-full border border-gold/40" />

            <div className="h-2 w-2 rounded-full bg-gold" />

          </div>

          <span className="text-[10px] uppercase tracking-[0.15em] text-ivory/70">
            {ATLAS_CONTENT.mapLegend}
          </span>

        </div>

        {/* Map Instructions */}

        <p className="hidden text-xs text-ivory/40 lg:block">
          Drag to explore · Scroll or use controls
          to zoom
        </p>

        {/* Zoom Level */}

        <div className="flex items-center justify-between gap-5">

          <span className="font-mono text-[11px] text-gold">
            {view.zoom.toFixed(1)}×
          </span>

          <span className="text-[10px] uppercase tracking-widest text-ivory/40">
            {destinations.length
              .toString()
              .padStart(2, "0")}{" "}
            Locations
          </span>

        </div>

      </div>

    </div>
  );
}