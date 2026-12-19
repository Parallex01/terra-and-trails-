const BASE_URL = "https://images.unsplash.com";

// ========================================
// IMAGE URL GENERATOR
// ========================================

function photo(
  id: string,
  width = 1600,
  quality = 85
): string {
  return (
    `${BASE_URL}/${id}` +
    `?auto=format&fit=crop&w=${width}&q=${quality}`
  );
}

// ========================================
// EXPERIENCE IMAGES
// ========================================

export const experienceImages = {

  // PAGE HERO

  hero: {
    main: photo(
      "photo-1546182990-dffeafbe841d",
      2400,
      90
    ),

    alternative: photo(
      "photo-1516426122078-c23e76319801",
      2400,
      90
    ),
  },

  // WILDLIFE & SAFARI

  wildlife: {
    cover: photo(
      "photo-1516426122078-c23e76319801"
    ),

    safari: photo(
      "photo-1547970810-dc1eac37d174"
    ),

    lion: photo(
      "photo-1546182990-dffeafbe841d"
    ),

    nature: photo(
      "photo-1472396961693-142e6e269027"
    ),
  },

  // TREKKING & ADVENTURE

  adventure: {
    cover: photo(
      "photo-1551632811-561732d1e306"
    ),

    mountains: photo(
      "photo-1464822759023-fed622ff2c3b"
    ),

    nepal: photo(
      "photo-1544735716-392fe2489ffa"
    ),

    camping: photo(
      "photo-1504280390367-361c6d9f38f4"
    ),

    iceland: photo(
      "photo-1504829857797-ddff29c27927"
    ),
  },

  // CULTURE & HERITAGE

  culture: {
    cover: photo(
      "photo-1552832230-c0197dd311b5"
    ),

    italy: photo(
      "photo-1516483638261-f4dbaf036963"
    ),

    bali: photo(
      "photo-1537996194471-e657df975ab4"
    ),

    thailand: photo(
      "photo-1528181304800-259b08848526"
    ),
  },

  // WELLNESS & REJUVENATION

  wellness: {
    cover: photo(
      "photo-1540555700478-4be289fbecef"
    ),

    yoga: photo(
      "photo-1544367567-0f2fcb009e0b"
    ),

    nature: photo(
      "photo-1441974231531-c6227db76b6e"
    ),

    retreat: photo(
      "photo-1571896349842-33c89424de2d"
    ),
  },

  // OCEAN & ISLANDS

  ocean: {
    cover: photo(
      "photo-1510414842594-a61c69b5ae57"
    ),

    island: photo(
      "photo-1500375592092-40eb2168fd21"
    ),

    underwater: photo(
      "photo-1546026423-cc4642628d2b"
    ),

    thailand: photo(
      "photo-1528181304800-259b08848526"
    ),
  },

  // PHOTOGRAPHY & NATURE

  photography: {
    cover: photo(
      "photo-1472396961693-142e6e269027"
    ),

    landscape: photo(
      "photo-1500530855697-b586d89ba3ee"
    ),

    iceland: photo(
      "photo-1504829857797-ddff29c27927"
    ),

    mountains: photo(
      "photo-1464822759023-fed622ff2c3b"
    ),
  },

  // CULINARY EXPERIENCES

  culinary: {
    cover: photo(
      "photo-1473093295043-cdd812d0e601"
    ),

    italian: photo(
      "photo-1551183053-bf91a1d81141"
    ),

    asian: photo(
      "photo-1512621776951-a57141f2eefd"
    ),

    dining: photo(
      "photo-1517248135467-4c7edcad34c4"
    ),
  },

  // LUXURY & PRIVATE EXPERIENCES

  luxury: {
    cover: photo(
      "photo-1571896349842-33c89424de2d"
    ),

    maldives: photo(
      "photo-1510414842594-a61c69b5ae57"
    ),

    alpine: photo(
      "photo-1464822759023-fed622ff2c3b"
    ),

    retreat: photo(
      "photo-1540555700478-4be289fbecef"
    ),
  },

  // PERSONALISED EXPERIENCE CTA

  cta: {
    background: photo(
      "photo-1500530855697-b586d89ba3ee",
      2400,
      90
    ),
  },
};