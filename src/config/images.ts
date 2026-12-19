const BASE = "https://images.unsplash.com";

function photo(
  id: string,
  width = 1200,
  quality = 85
) {
  return `${BASE}/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export const images = {
  // Homepage Hero Images

  hero: {
    safari: photo(
      "photo-1516426122078-c23e76319801",
      2400
    ),

    mountains: photo(
      "photo-1464822759023-fed622ff2c3b",
      2400
    ),

    nature: photo(
      "photo-1500530855697-b586d89ba3ee",
      2400
    ),
  },

  // Brand Introduction Images

  brand: {
    story: photo(
      "photo-1551632811-561732d1e306",
      1400
    ),

    wilderness: photo(
      "photo-1472396961693-142e6e269027",
      1000
    ),
  },

  // Homepage Featured Destinations

  destinations: {
    africa: photo(
      "photo-1516426122078-c23e76319801"
    ),

    asia: photo(
      "photo-1537996194471-e657df975ab4"
    ),

    europe: photo(
      "photo-1464822759023-fed622ff2c3b"
    ),

    islands: photo(
      "photo-1510414842594-a61c69b5ae57"
    ),
  },

  // Dedicated Destination Pages

  destinationPages: {
    hero: photo(
      "photo-1472396961693-142e6e269027",
      2400
    ),

    tanzania: photo(
      "photo-1516426122078-c23e76319801",
      1400
    ),

    bali: photo(
      "photo-1537996194471-e657df975ab4",
      1400
    ),

    switzerland: photo(
      "photo-1464822759023-fed622ff2c3b",
      1400
    ),

    maldives: photo(
      "photo-1510414842594-a61c69b5ae57",
      1400
    ),

    nepal: photo(
      "photo-1544735716-392fe2489ffa",
      1400
    ),

    italy: photo(
      "photo-1516483638261-f4dbaf036963",
      1400
    ),

    kenya: photo(
      "photo-1547970810-dc1eac37d174",
      1400
    ),

    thailand: photo(
      "photo-1528181304800-259b08848526",
      1400
    ),

    iceland: photo(
      "photo-1504829857797-ddff29c27927",
      1400
    ),
  },

  // Travel Experiences

  experiences: {
    trekking: photo(
      "photo-1551632811-561732d1e306"
    ),

    camping: photo(
      "photo-1504280390367-361c6d9f38f4"
    ),

    wildlife: photo(
      "photo-1516426122078-c23e76319801"
    ),

    roadTrip: photo(
      "photo-1469854523086-cc02fe5d8800"
    ),
  },

  // Luxury Stays

  stays: {
    wilderness: photo(
      "photo-1449158743715-0a90ebb6d2d8"
    ),

    resort: photo(
      "photo-1571896349842-33c89424de2d"
    ),

    retreat: photo(
      "photo-1441974231531-c6227db76b6e"
    ),
  },

  // Signature Journeys

  journeys: {
    mountain: photo(
      "photo-1464822759023-fed622ff2c3b"
    ),

    safari: photo(
      "photo-1516426122078-c23e76319801"
    ),

    tropical: photo(
      "photo-1537996194471-e657df975ab4"
    ),
  },

  // Travel Journal

  journal: {
    adventure: photo(
      "photo-1469854523086-cc02fe5d8800"
    ),

    mountains: photo(
      "photo-1464822759023-fed622ff2c3b"
    ),

    nature: photo(
      "photo-1472396961693-142e6e269027"
    ),
  },

  // Journey Planning CTA

  cta: {
    background: photo(
      "photo-1470252649378-9c29740c9fa8",
      2400
    ),
  },
};