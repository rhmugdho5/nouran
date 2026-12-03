// Product helpers used by the pages. The product data itself lives in
// src/data/products.js; this file only reads it.

import { business } from "../data/business.js";
import { homepage } from "../data/homepage.js";
import { products } from "../data/products.js";
import { categories, priceRanges } from "../data/categories.js";
import { policies } from "../data/policies.js";
import { mainMenu, footerMenus } from "../data/navigation.js";
import { validateData } from "./validate.js";

// Checked once when the site loads. Products with serious mistakes are left
// out; dataReport explains why (see the browser console or `npm run check`).
export const dataReport = validateData({
  business, homepage, products, categories, priceRanges, policies, mainMenu, footerMenus,
});

export const allProducts = dataReport.products;

export function productPath(product) {
  return `/product/${product.slug}`;
}

export function shopPath(category) {
  return category ? `/shop?category=${encodeURIComponent(category)}` : "/shop";
}

// Finds a product from the end of its web address, e.g. "golden-sunset-1" -> id 1.
export function findProductBySlug(slug) {
  const text = String(slug ?? "");
  const match = text.match(/(\d+)$/);
  const byId = match && allProducts.find((p) => p.id === Number(match[1]));
  return byId || allProducts.find((p) => p.slug === text) || null;
}

export function findProductById(id) {
  return allProducts.find((p) => p.id === Number(id)) || null;
}

// Higher id = added later = newer.
export function newestFirst(list) {
  return [...list].sort((a, b) => b.id - a.id);
}

export function productsInCategory(category) {
  return allProducts.filter((p) => p.category === category);
}

// One entry per category in categories.js, with a picture taken from the
// first product in that category.
export function getCollections() {
  return categories
    .filter((name) => typeof name === "string" && name.trim())
    .map((name) => {
      const items = productsInCategory(name.trim());
      const withImage = items.find((p) => p.images.length);
      return { name: name.trim(), count: items.length, image: withImage ? withImage.images[0] : "" };
    });
}

export const SORT_OPTIONS = [
  { value: "newest", label: "Newest first" },
  { value: "price-low", label: "Price: low to high" },
  { value: "price-high", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

export function inPriceRange(price, range) {
  if (!range) return true;
  if (range.min !== undefined && price < range.min) return false;
  if (range.max !== undefined && price > range.max) return false;
  return true;
}

// Used by the Shop page: search, filters and sorting.
export function filterProducts({ search = "", category = "", priceRange = null, availability = "", sort = "newest" }) {
  const words = search.toLowerCase().split(/\s+/).filter(Boolean);
  const list = allProducts.filter((p) => {
    const text = `${p.name} ${p.category} ${p.description} ${p.sizes.join(" ")}`.toLowerCase();
    if (words.some((word) => !text.includes(word))) return false;
    if (category && p.category !== category) return false;
    if (!inPriceRange(p.price, priceRange)) return false;
    if (availability === "in-stock" && !p.inStock) return false;
    if (availability === "sold-out" && p.inStock) return false;
    return true;
  });
  if (sort === "price-low") return list.sort((a, b) => a.price - b.price || b.id - a.id);
  if (sort === "price-high") return list.sort((a, b) => b.price - a.price || b.id - a.id);
  if (sort === "name") return list.sort((a, b) => a.name.localeCompare(b.name));
  return newestFirst(list);
}
