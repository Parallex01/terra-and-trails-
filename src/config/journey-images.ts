const BASE = "https://images.unsplash.com";

function photo(
  id: string,
  width = 1400,
  quality = 85
) {
  return `${BASE}/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export const journeyImages = {

  hero: {
    main: photo(
      "photo-1516426122078-c23e76319801",
      2400,
      90
    ),

    mountains: photo(
      "photo-1464822759023-fed622ff2c3b",
      2400
    ),
  },

  tanzania: {
    cover: photo(
      "photo-1516426122078-c23e76319801"
    ),

    hero: photo(
      "photo-1516426122078-c23e76319801",
      2400
    ),

    wildlife: photo(
      "photo-1547970810-dc1eac37d174"
    ),

    wilderness: photo(
      "photo-1472396961693-142e6e269027"
    ),
  },

  bali: {
    cover: photo(
      "photo-1537996194471-e657df975ab4"
    ),

    hero: photo(
      "photo-1537996194471-e657df975ab4",
      2400
    ),

    nature: photo(
      "photo-1441974231531-c6227db76b6e"
    ),
  },

  switzerland: {
    cover: photo(
      "photo-1464822759023-fed622ff2c3b"
    ),

    hero: photo(
      "photo-1464822759023-fed622ff2c3b",
      2400
    ),

    adventure: photo(
      "photo-1551632811-561732d1e306"
    ),
  },

  maldives: {
    cover: photo(
      "photo-1510414842594-a61c69b5ae57"
    ),

    hero: photo(
      "photo-1510414842594-a61c69b5ae57",
      2400
    ),

    resort: photo(
      "photo-1571896349842-33c89424de2d"
    ),
  },

  nepal: {
    cover: photo(
      "photo-1544735716-392fe2489ffa"
    ),

    hero: photo(
      "photo-1544735716-392fe2489ffa",
      2400
    ),
  },

  italy: {
    cover: photo(
      "photo-1516483638261-f4dbaf036963"
    ),

    hero: photo(
      "photo-1516483638261-f4dbaf036963",
      2400
    ),
  },

  kenya: {
    cover: photo(
      "photo-1547970810-dc1eac37d174"
    ),

    hero: photo(
      "photo-1547970810-dc1eac37d174",
      2400
    ),
  },

  thailand: {
    cover: photo(
      "photo-1528181304800-259b08848526"
    ),

    hero: photo(
      "photo-1528181304800-259b08848526",
      2400
    ),
  },

  iceland: {
    cover: photo(
      "photo-1504829857797-ddff29c27927"
    ),

    hero: photo(
      "photo-1504829857797-ddff29c27927",
      2400
    ),
  },

  bespoke: {
    background: photo(
      "photo-1469854523086-cc02fe5d8800",
      2400
    ),
  },

  styles: {
    wildlife: photo(
      "photo-1547970810-dc1eac37d174"
    ),

    adventure: photo(
      "photo-1551632811-561732d1e306"
    ),

    luxury: photo(
      "photo-1571896349842-33c89424de2d"
    ),

    culture: photo(
      "photo-1537996194471-e657df975ab4"
    ),

    wellness: photo(
      "photo-1441974231531-c6227db76b6e"
    ),

    exploration: photo(
      "photo-1469854523086-cc02fe5d8800"
    ),
  },
};