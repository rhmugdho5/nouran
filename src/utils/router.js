// A very small router. Page addresses look like  #/shop  or  #/product/golden-sunset-1.
// The part after # never reaches the server, so every page works on GitHub Pages,
// including after a refresh, without any extra configuration.

import { useEffect, useState } from "react";
import { mainMenu, footerMenus } from "../data/navigation.js";

function safeDecode(text) {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
}

function readLocation() {
  const hash = window.location.hash.replace(/^#/, "");
  const [rawPath = "", queryString = ""] = hash.split("?");
  const parts = rawPath.split("/").filter(Boolean).map(safeDecode);
  return { path: "/" + parts.join("/"), query: new URLSearchParams(queryString) };
}

export function useRoute() {
  const [route, setRoute] = useState(readLocation);
  useEffect(() => {
    const update = () => setRoute(readLocation());
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  return route;
}

// "/shop?category=Floral & Botanical" -> "#/shop?category=Floral%20%26%20Botanical"
// (so the paths in navigation.js can be written in plain words)
export function toHref(path) {
  const text = String(path ?? "/");
  if (/^(https?:|mailto:|tel:)/.test(text)) return text;
  const [route, query] = text.split(/\?(.*)/s);
  const cleanRoute = "/" + route.split("/").filter(Boolean).join("/");
  if (!query) return "#" + cleanRoute;
  const pairs = query.split(/&(?=[A-Za-z]+=)/).map((pair) => {
    const [key, value = ""] = pair.split(/=(.*)/s);
    return `${key}=${encodeURIComponent(safeDecode(value))}`;
  });
  return `#${cleanRoute}?${pairs.join("&")}`;
}

export function navigate(path, { replace = false } = {}) {
  const href = toHref(path);
  if (replace) {
    window.history.replaceState(null, "", href);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = href.slice(1);
  }
}

export function isCurrentPath(linkPath, currentPath) {
  const route = String(linkPath).split("?")[0] || "/";
  if (route === "/") return currentPath === "/";
  return currentPath === route || currentPath.startsWith(route + "/");
}

// The menu label for a page (from navigation.js) is used as its heading,
// so renaming "Shop" to "Gallery" in the menu also renames the page.
export function pageLabel(path, fallback) {
  const links = [...mainMenu, ...footerMenus.flatMap((menu) => menu.links || [])];
  const found = links.find((link) => link && String(link.path).split("?")[0] === path);
  return found ? found.label : fallback;
}
