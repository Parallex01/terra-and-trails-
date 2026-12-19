import type {
    JourneyLocation,
  } from "../types/tour";
  
  // ========================================
  // MAP CONFIGURATION
  // ========================================
  
  export const JOURNEY_MAP_CONFIG = {
    geographyUrl:
      "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json",
  
    width: 900,
    height: 600,
  
    minZoom: 1,
    maxZoom: 8,
    zoomStep: 1.4,
  
    colors: {
      ocean: "#10251f",
      land: "#28463d",
      landHover: "#36584b",
      border: "#65786a",
      gold: "#c5a574",
      ivory: "#f5f1e8",
      grid: "#c5a574",
      dark: "#101412",
    },
  } as const;
  
  // ========================================
  // MAP TYPES
  // ========================================
  
  export type MapCoordinates = [
    number,
    number,
  ];
  
  export interface JourneyMapView {
    center: MapCoordinates;
    zoom: number;
  }
  
  export interface JourneyProjection {
    center: MapCoordinates;
    scale: number;
  }
  
  // ========================================
  // CALCULATE AUTOMATIC MAP POSITION
  // ========================================
  
  export function getJourneyProjection(
    route: JourneyLocation[]
  ): JourneyProjection {
    if (route.length === 0) {
      return {
        center: [0, 0],
        scale: 140,
      };
    }
  
    const longitudes = route.map(
      (location) => location.coordinates[0]
    );
  
    const latitudes = route.map(
      (location) => location.coordinates[1]
    );
  
    const minLongitude = Math.min(...longitudes);
    const maxLongitude = Math.max(...longitudes);
  
    const minLatitude = Math.min(...latitudes);
    const maxLatitude = Math.max(...latitudes);
  
    const center: MapCoordinates = [
      (minLongitude + maxLongitude) / 2,
      (minLatitude + maxLatitude) / 2,
    ];
  
    const longitudeSpan =
      maxLongitude - minLongitude;
  
    const latitudeSpan =
      maxLatitude - minLatitude;
  
    const latitudeCorrection = Math.max(
      Math.cos((center[1] * Math.PI) / 180),
      0.25
    );
  
    const longitudeRadians =
      (longitudeSpan * Math.PI) / 180;
  
    const latitudeRadians =
      (latitudeSpan * Math.PI) / 180;
  
    const horizontalScale =
      (JOURNEY_MAP_CONFIG.width * 0.65) /
      Math.max(longitudeRadians, 0.001);
  
    const verticalScale =
      (JOURNEY_MAP_CONFIG.height * 0.65) /
      Math.max(
        latitudeRadians / latitudeCorrection,
        0.001
      );
  
    const scale = Math.min(
      Math.max(
        Math.min(horizontalScale, verticalScale),
        140
      ),
      60000
    );
  
    return {
      center,
      scale,
    };
  }
  
  // ========================================
  // DEFAULT MAP VIEW
  // ========================================
  
  export function getDefaultJourneyView(
    route: JourneyLocation[]
  ): JourneyMapView {
    return {
      center: getJourneyProjection(route).center,
      zoom: 1,
    };
  }
  
  // ========================================
  // LIMIT ZOOM LEVEL
  // ========================================
  
  export function clampJourneyZoom(
    zoom: number
  ): number {
    return Math.min(
      JOURNEY_MAP_CONFIG.maxZoom,
      Math.max(
        JOURNEY_MAP_CONFIG.minZoom,
        zoom
      )
    );
  }
  
  // ========================================
  // FORMAT GEOGRAPHICAL COORDINATES
  // ========================================
  
  export function formatCoordinates(
    coordinates: MapCoordinates
  ): string {
    const [longitude, latitude] = coordinates;
  
    const latitudeDirection =
      latitude >= 0 ? "N" : "S";
  
    const longitudeDirection =
      longitude >= 0 ? "E" : "W";
  
    return (
      `${Math.abs(latitude).toFixed(2)}° ` +
      `${latitudeDirection}, ` +
      `${Math.abs(longitude).toFixed(2)}° ` +
      `${longitudeDirection}`
    );
  }