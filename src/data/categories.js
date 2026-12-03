// =====================================================================
//  CATEGORIES (collections)
//  Add a line to create a category. It appears automatically in the
//  Shop filter, the Collections page and the homepage.
//  The "category" of each product in products.js must match one of these
//  names exactly (same spelling, spaces and capital letters).
// =====================================================================

export const categories = [
  "Abstract Art",
  "Minimalist Art",
  "Floral & Botanical",
  "Islamic Calligraphy",
  "Nature & Landscape",
  "Custom Canvas Art",
];

// ---------------------------------------------------------------------
//  PRICE FILTER on the Shop page
//  min and max are in taka and include the number itself.
//  Leave out min or max for "under" / "over" ranges.
// ---------------------------------------------------------------------
export const priceRanges = [
  { label: "Under ৳1,500", max: 1499 },
  { label: "৳1,500 to ৳3,000", min: 1500, max: 3000 },
  { label: "Over ৳3,000", min: 3001 },
];
