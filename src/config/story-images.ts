const BASE_URL = "https://images.unsplash.com";

function photo(
  id: string,
  width: number = 1600,
  quality: number = 85
): string {
  return `${BASE_URL}/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export const storyImages = {
  // ========================================
  // CINEMATIC HERO
  // ========================================

  hero: {
    desktop: photo(
      "photo-1500530855697-b586d89ba3ee",
      2560,
      90
    ),

    mobile: photo(
      "photo-1500530855697-b586d89ba3ee",
      1080,
      85
    ),
  },

  // ========================================
  // OUR BEGINNING
  // ========================================

  beginning: {
    main: photo(
      "photo-1551632811-561732d1e306",
      1600
    ),

    secondary: photo(
      "photo-1469854523086-cc02fe5d8800",
      1000
    ),
  },

  // ========================================
  // BRAND MEANING
  // ========================================

  meaning: {
    terra: photo(
      "photo-1472396961693-142e6e269027",
      1800
    ),

    trails: photo(
      "photo-1464822759023-fed622ff2c3b",
      1800
    ),
  },

  // ========================================
  // TRAVEL PHILOSOPHY
  // ========================================

  philosophy: {
    nature: photo(
      "photo-1441974231531-c6227db76b6e",
      1800
    ),
  
    culture: photo(
      "photo-1537996194471-e657df975ab4",
      1800
    ),
  
    adventure: photo(
      "photo-1551632811-561732d1e306",
      1800
    ),
  
    personal: photo(
      "photo-1469854523086-cc02fe5d8800",
      1800
    ),
  },

  // ========================================
  // STORY GALLERY
  // ========================================

  gallery: {
    africa: photo(
      "photo-1516426122078-c23e76319801",
      1600
    ),

    culture: photo(
      "photo-1528181304800-259b08848526",
      1200
    ),

    islands: photo(
      "photo-1510414842594-a61c69b5ae57",
      1200
    ),

    mountains: photo(
      "photo-1544735716-392fe2489ffa",
      1600
    ),

    europe: photo(
      "photo-1516483638261-f4dbaf036963",
      1400
    ),

    wilderness: photo(
      "photo-1504829857797-ddff29c27927",
      1600
    ),
  },

  // ========================================
  // OUR DIFFERENCE
  // ========================================

  difference: {
    main: photo(
      "photo-1449158743715-0a90ebb6d2d8",
      1600
    ),

    secondary: photo(
      "photo-1571896349842-33c89424de2d",
      1200
    ),
  },

  // ========================================
  // FINAL STORY CTA
  // ========================================

  cta: {
    background: photo(
      "photo-1470252649378-9c29740c9fa8",
      2400,
      90
    ),
  },
  

};