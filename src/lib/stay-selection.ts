// ========================================
// STAY SELECTION CONFIGURATION
// ========================================

export const STAY_QUERY_PARAMETER = "stay";

export const JOURNEY_PLANNER_PATH =
  "/journeys/";

export const JOURNEY_PLANNER_ANCHOR =
  "#bespoke-journeys";

// ========================================
// GENERATE ACCOMMODATION ID
// ========================================

export function createStayId(
  journeySlug: string,
  accommodationIndex: number
): string {
  return (
    `${journeySlug}-stay-` +
    `${accommodationIndex + 1}`
  );
}

// ========================================
// GENERATE PLANNER URL
// ========================================

export function createStayPlannerUrl(
  stayId: string
): string {
  const params = new URLSearchParams();

  params.set(
    STAY_QUERY_PARAMETER,
    stayId
  );

  return (
    `${JOURNEY_PLANNER_PATH}` +
    `?${params.toString()}` +
    `${JOURNEY_PLANNER_ANCHOR}`
  );
}

// ========================================
// GET DEFAULT PLANNER URL
// ========================================

export function getJourneyPlannerUrl(): string {
  return (
    JOURNEY_PLANNER_PATH +
    JOURNEY_PLANNER_ANCHOR
  );
}

// ========================================
// READ SELECTED STAY FROM URL
// ========================================

export function getSelectedStayId(
  search: string
): string | null {
  const params =
    new URLSearchParams(search);

  const stayId = params.get(
    STAY_QUERY_PARAMETER
  );

  return stayId?.trim() || null;
}

// ========================================
// REMOVE SELECTED STAY FROM URL
// ========================================

export function removeStayFromUrl(
  currentUrl: string
): string {
  const url = new URL(currentUrl);

  url.searchParams.delete(
    STAY_QUERY_PARAMETER
  );

  return (
    url.pathname +
    url.search +
    url.hash
  );
}