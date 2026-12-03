import { business } from "../data/business.js";

// 1500 -> "৳1,500"
export function formatPrice(amount) {
  const number = Number(amount);
  if (!Number.isFinite(number)) return "";
  return business.currencySymbol + number.toLocaleString("en-US");
}

// Discount in percent, or 0 when the product has no (valid) oldPrice.
export function discountPercent(product) {
  if (!(product.oldPrice > product.price)) return 0;
  return Math.round((1 - product.price / product.oldPrice) * 100);
}

// "1 artwork", "3 artworks"
export function countLabel(count, word = "artwork") {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}
