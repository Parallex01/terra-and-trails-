import type {
    Coordinates,
    DestinationRegion,
  } from "../types/destination";
  
  // ========================================
  // ATLAS TYPES
  // ========================================
  
  export type AtlasRegion =
    | "All Destinations"
    | DestinationRegion;
  
  export interface AtlasView {
    center: Coordinates;
    zoom: number;
  }
  
  export interface AtlasRegionConfig extends AtlasView {
    label: string;
    number: string;
    description: string;
  }
  
  // ========================================
  // MAP CONFIGURATION
  // ========================================
  
  export const ATLAS_CONFIG = {
    geographyUrl:
      "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json",
  
    width: 1200,
    height: 650,
  
    projection: "geoEqualEarth" as const,
  
    projectionConfig: {
      scale: 210,
    },
  
    defaultCenter: [15, 10] as Coordinates,
    defaultZoom: 1,
  
    minZoom: 1,
    maxZoom: 6,
    zoomStep: 1.4,
  
    defaultDestinationId: 1,
  
    enablePan: true,
    enableZoom: true,
    showGraticule: true,
    showCountryBorders: true,
    showMarkerLabels: true,
    showCompass: true,
  };
  
  // ========================================
  // ATLAS COLOURS
  // ========================================
  
  export const ATLAS_COLORS = {
    background: "#142e29",
    ocean: "#142e29",
    panel: "#10251f",
    dark: "#101412",
  
    land: "#28463d",
    landHover: "#36584b",
    landActive: "#426354",
  
    border: "#65786a",
    borderHover: "#c5a574",
  
    graticule: "rgba(197, 165, 116, 0.12)",
    equator: "rgba(197, 165, 116, 0.25)",
    divider: "rgba(245, 241, 232, 0.12)",
  
    gold: "#c5a574",
    goldLight: "#e1c89f",
    ivory: "#f5f1e8",
    stone: "#e4ded3",
  
    textPrimary: "#f5f1e8",
    textSecondary: "rgba(245, 241, 232, 0.65)",
    textMuted: "rgba(245, 241, 232, 0.40)",
  
    marker: "#c5a574",
    markerHover: "#f5f1e8",
    markerActive: "#e1c89f",
  
    markerRing: "rgba(197, 165, 116, 0.45)",
    markerGlow: "rgba(197, 165, 116, 0.18)",
  
    tooltipBackground: "#101412",
    tooltipText: "#f5f1e8",
    tooltipBorder: "#c5a574",
  };
  
  // ========================================
  // REGIONAL MAP POSITIONS
  // ========================================
  
  export const ATLAS_REGIONS: Record<
    AtlasRegion,
    AtlasRegionConfig
  > = {
    "All Destinations": {
      label: "The World",
      number: "00",
      center: [15, 10],
      zoom: 1,
      description:
        "One world. Endless extraordinary possibilities.",
    },
  
    Africa: {
      label: "Africa",
      number: "01",
      center: [25, 2],
      zoom: 2.4,
      description:
        "Untamed wilderness, remarkable wildlife and unforgettable encounters.",
    },
  
    Asia: {
      label: "Asia",
      number: "02",
      center: [100, 20],
      zoom: 2.1,
      description:
        "Ancient cultures, dramatic landscapes and journeys beyond the familiar.",
    },
  
    Europe: {
      label: "Europe",
      number: "03",
      center: [10, 52],
      zoom: 2.8,
      description:
        "Timeless landscapes, alpine adventures and extraordinary heritage.",
    },
  
    Islands: {
      label: "Island Escapes",
      number: "04",
      center: [73.51, 4.17],
      zoom: 3.5,
      description:
        "Secluded shores, turquoise waters and the freedom to slow down.",
    },
  };
  
  // ========================================
  // REGION NAVIGATION
  // ========================================
  
  export const ATLAS_REGION_ORDER: AtlasRegion[] = [
    "All Destinations",
    "Africa",
    "Asia",
    "Europe",
    "Islands",
  ];
  
  // ========================================
  // MARKER CONFIGURATION
  // ========================================
  
  export const ATLAS_MARKER_CONFIG = {
    radius: 4,
    hoverRadius: 6,
    activeRadius: 7,
  
    hitRadius: 16,
  
    ringRadius: 11,
    activeRingRadius: 15,
  
    pulseRadius: 23,
    pulseDuration: 2.5,
  
    strokeWidth: 1.2,
  
    labelFontSize: 10,
    labelOffsetX: 12,
    labelOffsetY: -10,
    labelLetterSpacing: 0.5,
  
    labelOffsets: {
      tanzania: [12, 17],
      kenya: [12, -12],
      switzerland: [-12, -12],
      italy: [12, 16],
      bali: [12, 16],
      maldives: [-12, 15],
      nepal: [12, -12],
      thailand: [12, -10],
      iceland: [12, -10],
    } as Record<string, [number, number]>,
  };
  
  // ========================================
  // ANIMATION CONFIGURATION
  // ========================================
  
  export const ATLAS_ANIMATION = {
    mapTransitionDuration: 0.8,
    markerTransitionDuration: 0.25,
    previewTransitionDuration: 0.6,
    imageTransitionDuration: 0.8,
    textTransitionDuration: 0.5,
    staggerDelay: 0.08,
  
    easing: [0.22, 1, 0.36, 1] as [
      number,
      number,
      number,
      number
    ],
  };
  
  // ========================================
  // ATLAS CONTENT
  // ========================================
  
  export const ATLAS_CONTENT = {
    eyebrow: "The Explorer's Atlas — Vol. 01",
  
    title: "Where will the",
  
    italicTitle: "world take you?",
  
    description:
      "From the untouched wilderness of Africa to the remote islands of the Indian Ocean, discover extraordinary places and journeys beyond the ordinary.",
  
    mapInstruction:
      "Select a destination marker to begin exploring.",
  
    mapCaption:
      "A world of extraordinary possibilities.",
  
    mapLegend: "Terra & Trails Destinations",
  
    exploreButton: "Explore Destination",
  
    resetButton: "Reset Map",
  
    previousButton: "Previous Destination",
  
    nextButton: "Next Destination",
  
    indexTitle: "The Destination Index",
  
    indexDescription:
      "Nine extraordinary destinations. Countless ways to experience the world.",
  };
  
  // ========================================
  // HELPER FUNCTIONS
  // ========================================
  
  export function getAtlasRegionView(
    region: AtlasRegion
  ): AtlasView {
    const configuration = ATLAS_REGIONS[region];
  
    return {
      center: configuration.center,
      zoom: configuration.zoom,
    };
  }
  
  export function getDefaultAtlasView(): AtlasView {
    return {
      center: ATLAS_CONFIG.defaultCenter,
      zoom: ATLAS_CONFIG.defaultZoom,
    };
  }
  
  export function clampAtlasZoom(zoom: number) {
    return Math.min(
      ATLAS_CONFIG.maxZoom,
      Math.max(ATLAS_CONFIG.minZoom, zoom)
    );
  }
  
  export function getMarkerLabelOffset(
    slug: string
  ): [number, number] {
    return (
      ATLAS_MARKER_CONFIG.labelOffsets[slug] ?? [
        ATLAS_MARKER_CONFIG.labelOffsetX,
        ATLAS_MARKER_CONFIG.labelOffsetY,
      ]
    );
  }