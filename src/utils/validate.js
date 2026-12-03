// Checks the data files for mistakes and explains them in plain words.
// Used by the website (browser console + the yellow panel during
// `npm run dev`) and by `npm run check` / `npm run build`.
//
// errors   = something is broken (that product is hidden, or the build stops)
// warnings = the site works, but something needs your attention

import { slugify, hasValue, isPlaceholder, normalizeWhatsAppNumber } from "./helpers.js";

const PRODUCT_FIELDS = [
  "id", "name", "price", "oldPrice", "category", "description",
  "images", "sizes", "details", "inStock", "featured", "isNew",
];
const TRUE_FALSE_FIELDS = ["inStock", "featured", "isNew"];
const PAGES = ["shop", "collections", "about", "contact", "cart", "checkout"];

function guessField(key) {
  const k = key.toLowerCase();
  const exact = PRODUCT_FIELDS.find((field) => field.toLowerCase() === k);
  if (exact) return exact;
  if (k.startsWith("image") || k.startsWith("photo") || k.startsWith("picture")) return "images";
  if (k.startsWith("size")) return "sizes";
  if (k.includes("old") || k.includes("original") || k.includes("regular")) return "oldPrice";
  if (k.includes("stock") || k.includes("avail")) return "inStock";
  if (k.includes("feature")) return "featured";
  if (k.includes("new")) return "isNew";
  if (k.includes("detail") || k.includes("spec")) return "details";
  if (k.includes("desc")) return "description";
  if (k.includes("categor")) return "category";
  if (k.includes("title")) return "name";
  return "";
}

function toTrueFalse(value, fallback) {
  if (value === true || value === "true") return true;
  if (value === false || value === "false") return false;
  return fallback;
}

function toList(value) {
  if (typeof value === "string") value = [value];
  if (!Array.isArray(value)) return [];
  return value.map((item) => String(item ?? "").trim()).filter(Boolean);
}

function toNumber(value) {
  if (typeof value === "string") value = value.replace(/[,\s৳]/g, "");
  if (value === "" || value === null || value === undefined) return NaN;
  return Number(value);
}

// Turns the raw list from products.js into safe, complete product objects.
// Optional fields get sensible defaults, so a missing field never crashes the site.
export function prepareProducts(rawList, categoryNames = []) {
  const errors = [];
  const warnings = [];
  const products = [];
  const usedIds = new Map(); // id -> name of the product that has it
  const knownCategories = new Set(categoryNames);

  if (!Array.isArray(rawList)) {
    errors.push("products.js: `products` must be a list that starts with [ and ends with ].");
    return { products, errors, warnings };
  }

  rawList.forEach((raw, index) => {
    const where = `products.js, product ${index + 1}${raw && raw.name ? ` ("${raw.name}")` : ""}`;
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      errors.push(`${where}: this is not a product block { ... }. It is hidden.`);
      return;
    }

    for (const key of Object.keys(raw)) {
      if (PRODUCT_FIELDS.includes(key)) continue;
      const guess = guessField(key);
      warnings.push(`${where}: unknown field "${key}"${guess ? ` (did you mean "${guess}"?)` : ""}. It is ignored.`);
    }

    const id = typeof raw.id === "string" && /^\s*\d+\s*$/.test(raw.id) ? Number(raw.id) : raw.id;
    if (!Number.isInteger(id) || id <= 0) {
      errors.push(`${where}: "id" must be a whole number such as 9. The product is hidden.`);
      return;
    }
    if (usedIds.has(id)) {
      errors.push(
        `${where}: id ${id} is already used by "${usedIds.get(id)}". Give this product the next unused number. It is hidden until then.`,
      );
      return;
    }
    if (typeof raw.id === "string") warnings.push(`${where}: write the id without quotes, like  id: ${id},`);

    const name = String(raw.name ?? "").trim();
    if (!name) {
      errors.push(`${where}: "name" is missing. The product is hidden.`);
      return;
    }

    const price = toNumber(raw.price);
    if (!Number.isFinite(price) || price <= 0) {
      errors.push(`${where}: "price" must be a number such as 1500 (no ৳ sign). The product is hidden.`);
      return;
    }
    if (typeof raw.price === "string") warnings.push(`${where}: write the price without quotes, like  price: ${price},`);

    let oldPrice;
    if (raw.oldPrice !== undefined && raw.oldPrice !== null && raw.oldPrice !== "") {
      const value = toNumber(raw.oldPrice);
      if (Number.isFinite(value) && value > price) oldPrice = value;
      else warnings.push(`${where}: "oldPrice" must be a number higher than "price". No discount is shown.`);
    }

    const category = String(raw.category ?? "").trim();
    if (!category) {
      warnings.push(`${where}: "category" is missing. It only appears under "All categories".`);
    } else if (!knownCategories.has(category)) {
      const close = [...knownCategories].find((c) => c.toLowerCase().replace(/\s+/g, "") === category.toLowerCase().replace(/\s+/g, ""));
      warnings.push(
        `${where}: category "${category}" is not in categories.js${close ? ` (did you mean "${close}"?)` : ""}. Fix the spelling or add the category.`,
      );
    }

    const images = toList(raw.images);
    if (!images.length) warnings.push(`${where}: no "images" listed. The logo is shown instead.`);

    const flags = {};
    for (const field of TRUE_FALSE_FIELDS) {
      if (raw[field] !== undefined && typeof raw[field] !== "boolean") {
        warnings.push(`${where}: "${field}" must be true or false, without quotes.`);
      }
      flags[field] = toTrueFalse(raw[field], field === "inStock");
    }

    usedIds.set(id, name);
    products.push({
      id,
      name,
      price,
      oldPrice,
      category,
      description: String(raw.description ?? "").trim(),
      images,
      sizes: toList(raw.sizes),
      details: toList(raw.details),
      inStock: flags.inStock,
      featured: flags.featured,
      isNew: flags.isNew,
      // Web address part, e.g. "golden-sunset-1". The number at the end is the id,
      // so old links keep working even if you rename the product.
      slug: `${slugify(name) || "artwork"}-${id}`,
    });
  });

  return { products, errors, warnings };
}

function checkPath(path, where, policyKeys, categoryNames, warnings) {
  const text = String(path ?? "");
  if (/^(https?:|mailto:|tel:)/.test(text)) return;
  const [route, query = ""] = text.split("?");
  const parts = route.split("/").filter(Boolean);
  let ok = parts.length === 0 || (parts.length === 1 && PAGES.includes(parts[0]));
  if (parts[0] === "policy" && parts.length === 2) ok = policyKeys.includes(parts[1]);
  if (!text.startsWith("/")) ok = false;
  if (!ok) {
    warnings.push(`navigation.js: ${where} has path "${text}", which is not a page on this website.`);
    return;
  }
  const match = query.match(/category=(.*)$/);
  if (match) {
    let category = match[1];
    try { category = decodeURIComponent(category); } catch { /* keep as written */ }
    if (!categoryNames.includes(category)) {
      warnings.push(`navigation.js: ${where} links to category "${category}", which is not in categories.js.`);
    }
  }
}

// Checks every data file. Returns { errors, warnings, products }.
export function validateData(data) {
  const { business = {}, homepage = {}, products, categories, priceRanges, policies = {}, mainMenu, footerMenus } = data;
  const errors = [];
  const warnings = [];

  // categories.js
  const categoryNames = [];
  if (!Array.isArray(categories)) {
    errors.push("categories.js: `categories` must be a list that starts with [ and ends with ].");
  } else {
    categories.forEach((item, index) => {
      if (typeof item !== "string" || !item.trim()) {
        warnings.push(`categories.js: item ${index + 1} must be a name in quotes, like "Abstract Art".`);
      } else if (categoryNames.includes(item.trim())) {
        warnings.push(`categories.js: "${item}" is listed twice.`);
      } else {
        categoryNames.push(item.trim());
      }
    });
  }
  if (Array.isArray(priceRanges)) {
    priceRanges.forEach((range, index) => {
      const okNumber = (v) => v === undefined || Number.isFinite(v);
      if (!range || !range.label || !okNumber(range.min) || !okNumber(range.max) || (range.min === undefined && range.max === undefined)) {
        warnings.push(`categories.js: price range ${index + 1} needs a "label" and a number for "min" and/or "max".`);
      }
    });
  }

  // products.js
  const prepared = prepareProducts(products, categoryNames);
  errors.push(...prepared.errors);
  warnings.push(...prepared.warnings);
  const samples = prepared.products.filter((p) => p.images.some((src) => src.includes("demo-artwork")));
  if (samples.length) {
    warnings.push(`products.js: ${samples.length} product(s) still use the sample "demo-artwork" pictures. Replace them with your real paintings.`);
  }

  // business.js
  if (!hasValue(business.name)) errors.push('business.js: "name" is empty.');
  if (!normalizeWhatsAppNumber(business.whatsapp)) {
    warnings.push(
      `business.js: "whatsapp" is not a real number yet ("${business.whatsapp ?? ""}"). Ordering buttons stay switched off until you set it, e.g. "8801712345678".`,
    );
  }
  for (const field of ["email", "phone", "facebook", "instagram"]) {
    if (business[field] && isPlaceholder(business[field])) {
      warnings.push(`business.js: "${field}" still has the example value "${business[field]}". It is hidden on the website until you change it.`);
    }
  }
  const charge = Number(business.deliveryCharge);
  if (!Number.isFinite(charge) || charge < 0) errors.push('business.js: "deliveryCharge" must be a number such as 100.');

  // homepage.js
  if (!homepage.hero || !hasValue(homepage.hero.heading)) warnings.push("homepage.js: hero.heading is empty.");
  if (homepage.about && !Array.isArray(homepage.about.paragraphs)) {
    warnings.push('homepage.js: about.paragraphs must be a list: ["First paragraph", "Second paragraph"].');
  }
  const reviews = Array.isArray(homepage.testimonials) ? homepage.testimonials : [];
  reviews.forEach((item, index) => {
    if (!item || !hasValue(item.name) || !hasValue(item.review)) {
      warnings.push(`homepage.js: testimonial ${index + 1} needs both "name" and "review". It is hidden.`);
    } else if (/customer name|actual customer review|sample customer|lorem ipsum|placeholder/i.test(`${item.name} ${item.review}`)) {
      warnings.push(`homepage.js: testimonial ${index + 1} looks like sample text. Only show real reviews from real customers.`);
    }
  });

  // policies.js
  const policyKeys = Object.keys(policies);
  for (const [key, policy] of Object.entries(policies)) {
    if (!policy || !hasValue(policy.title) || !String(policy.content ?? "").trim()) {
      errors.push(`policies.js: "${key}" needs a title and content.`);
      continue;
    }
    if (!/^[a-z0-9-]+$/.test(key)) warnings.push(`policies.js: use only lowercase letters, numbers and dashes for the key "${key}".`);
    const gaps = String(policy.content).match(/\[[^\]]+\]/g) || [];
    if (gaps.length) {
      warnings.push(`policies.js: "${policy.title}" still has ${gaps.length} gap(s) to fill in, starting with ${gaps[0]}`);
    }
  }

  // navigation.js
  (Array.isArray(mainMenu) ? mainMenu : []).forEach((link, index) => {
    if (!link || !link.label) warnings.push(`navigation.js: mainMenu item ${index + 1} needs a "label".`);
    else checkPath(link.path, `mainMenu "${link.label}"`, policyKeys, categoryNames, warnings);
  });
  (Array.isArray(footerMenus) ? footerMenus : []).forEach((menu) => {
    (Array.isArray(menu?.links) ? menu.links : []).forEach((link, index) => {
      if (!link || !link.label) warnings.push(`navigation.js: footer link ${index + 1} under "${menu.heading}" needs a "label".`);
      else checkPath(link.path, `footer link "${link.label}"`, policyKeys, categoryNames, warnings);
    });
  });

  return { errors, warnings, products: prepared.products };
}

// Every image path used in the data files, with where it was written.
// `npm run check` uses this to make sure each file really exists.
export function collectImagePaths({ business = {}, homepage = {}, products = [] }) {
  const list = [
    { path: business.logo, where: "business.js logo" },
    { path: business.favicon, where: "business.js favicon" },
    { path: business.shareImage, where: "business.js shareImage" },
    { path: homepage.hero?.image, where: "homepage.js hero.image" },
    { path: homepage.about?.image, where: "homepage.js about.image" },
  ];
  (Array.isArray(products) ? products : []).forEach((product, index) => {
    const where = `products.js, product ${index + 1}${product?.name ? ` ("${product.name}")` : ""}`;
    toList(product?.images).forEach((path) => list.push({ path, where }));
  });
  return list.filter((item) => item.path && !/^(https?:|data:|\/\/)/i.test(item.path));
}
