// Small helper functions with no imports, shared by the website and by
// the `npm run check` script.

// true while you run `npm run dev`, false on the live website.
export const IS_DEV = process.env.NODE_ENV !== "production";

// "Floral & Botanical" -> "floral-and-botanical"
export function slugify(text) {
  return String(text ?? "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^\p{L}\p{M}\p{N}]+/gu, "-")
    .replace(/^-+|-+$/g, "");
}

// Example values such as "8801XXXXXXXXX", "hello@example.com",
// "https://facebook.com/yourpage" or "[Add your text]" are not real details.
export function isPlaceholder(value) {
  const text = String(value ?? "");
  return /X{3,}/.test(text) || /example\.com|yourpage|\[[^\]]*\]/i.test(text);
}

// true when a value is filled in with real information
export function hasValue(value) {
  const text = String(value ?? "").trim();
  return text !== "" && !isPlaceholder(text);
}

// "/images/products/a.jpg" -> "images/products/a.jpg"
// A path without the leading slash works both on your computer and on
// GitHub Pages (where the site lives in the /nouran/ folder).
export function cleanImagePath(path) {
  const text = String(path ?? "").trim();
  if (!text || /^(https?:|data:)/i.test(text) || text.startsWith("//")) return text;
  return text.replace(/^\.?\/+/, "").replace(/^public\//, "");
}

// Returns digits only, with country code, or "" if the number is not usable.
// Accepts "8801712345678", "+880 1712-345678" and "01712345678".
export function normalizeWhatsAppNumber(value) {
  if (!hasValue(value)) return "";
  let digits = String(value).replace(/\D/g, "");
  if (/^01\d{9}$/.test(digits)) digits = "88" + digits;
  return /^\d{10,15}$/.test(digits) ? digits : "";
}

// "NOURAN" -> "Nouran"
export function titleCase(text) {
  return String(text ?? "")
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
