const BASE_URL = "https://images.unsplash.com";

// ========================================
// REMOTE IMAGE HELPER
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
// ACCOMMODATION IMAGE COLLECTION
// ========================================

export const accommodationImages = {

  // ======================================
  // TANZANIA
  // ======================================

  tanzania: {
    retreat: photo(
      "photo-1449158743715-0a90ebb6d2d8"
    ),

    camp: photo(
      "photo-1504280390367-361c6d9f38f4"
    ),

    lodge: photo(
      "photo-1470770841072-f978cf4d019e"
    ),
  },

  // ======================================
  // BALI
  // ======================================

  bali: {
    villa: photo(
      "photo-1613490493576-7fde63acd811"
    ),

    retreat: photo(
      "photo-1571896349842-33c89424de2d"
    ),

    resort: photo(
      "photo-1542314831-068cd1dbfeeb"
    ),
  },

  // ======================================
  // SWITZERLAND
  // ======================================

  switzerland: {
    chalet: photo(
      "photo-1470770841072-f978cf4d019e"
    ),

    hotel: photo(
      "photo-1566073771259-6a8506099945"
    ),

    lodge: photo(
      "photo-1449158743715-0a90ebb6d2d8"
    ),
  },

  // ======================================
  // MALDIVES
  // ======================================

  maldives: {
    resort: photo(
      "photo-1571896349842-33c89424de2d"
    ),

    villa: photo(
      "photo-1510414842594-a61c69b5ae57"
    ),

    retreat: photo(
      "photo-1613490493576-7fde63acd811"
    ),
  },

  // ======================================
  // NEPAL
  // ======================================

  nepal: {
    hotel: photo(
      "photo-1566073771259-6a8506099945"
    ),

    lodge: photo(
      "photo-1449158743715-0a90ebb6d2d8"
    ),

    mountainStay: photo(
      "photo-1470770841072-f978cf4d019e"
    ),
  },

  // ======================================
  // ITALY
  // ======================================

  italy: {
    hotel: photo(
      "photo-1542314831-068cd1dbfeeb"
    ),

    villa: photo(
      "photo-1613490493576-7fde63acd811"
    ),

    boutique: photo(
      "photo-1566073771259-6a8506099945"
    ),
  },

  // ======================================
  // KENYA
  // ======================================

  kenya: {
    lodge: photo(
      "photo-1449158743715-0a90ebb6d2d8"
    ),

    camp: photo(
      "photo-1504280390367-361c6d9f38f4"
    ),

    retreat: photo(
      "photo-1571896349842-33c89424de2d"
    ),
  },

  // ======================================
  // THAILAND
  // ======================================

  thailand: {
    hotel: photo(
      "photo-1542314831-068cd1dbfeeb"
    ),

    retreat: photo(
      "photo-1613490493576-7fde63acd811"
    ),

    resort: photo(
      "photo-1571896349842-33c89424de2d"
    ),
  },

  // ======================================
  // ICELAND
  // ======================================

  iceland: {
    hotel: photo(
      "photo-1566073771259-6a8506099945"
    ),

    cabin: photo(
      "photo-1449158743715-0a90ebb6d2d8"
    ),

    lodge: photo(
      "photo-1470770841072-f978cf4d019e"
    ),
  },
};