// Page titles, descriptions and structured data for Google.

import { useEffect } from "react";
import { business } from "../data/business.js";
import { cleanImagePath } from "./helpers.js";

export function absoluteUrl(path) {
  return new URL(cleanImagePath(path), window.location.href.split("#")[0]).href;
}

// Sets the browser tab title and the page description.
export function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${business.name}` : `${business.name} | ${business.tagline}`;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", description || business.description);
  }, [title, description]);
}

// Adds a <script type="application/ld+json"> block while the page is open.
export function useStructuredData(data) {
  const json = data ? JSON.stringify(data) : "";
  useEffect(() => {
    if (!json) return undefined;
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.textContent = json;
    document.head.append(script);
    return () => script.remove();
  }, [json]);
}

export function productStructuredData(product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map(absoluteUrl),
    category: product.category,
    brand: { "@type": "Brand", name: business.name },
    offers: {
      "@type": "Offer",
      priceCurrency: business.currency,
      price: product.price,
      availability: `https://schema.org/${product.inStock ? "InStock" : "OutOfStock"}`,
    },
  };
}
