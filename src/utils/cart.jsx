// Shopping cart. It is saved in the visitor's browser (localStorage), so it
// survives a refresh. Each cart line is one product in one size.

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { findProductById } from "./products.js";
import { showToast } from "./toast.js";

const STORAGE_KEY = "nouran-cart";
const MAX_QUANTITY = 99;
const CartContext = createContext(null);

const lineKey = (item) => `${item.id}|${item.size}`;

function loadCart() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) return [];
    return saved
      .filter((item) => item && findProductById(item.id))
      .map((item) => ({
        id: Number(item.id),
        size: String(item.size ?? ""),
        qty: Math.min(MAX_QUANTITY, Math.max(1, Math.floor(Number(item.qty)) || 1)),
      }));
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Private browsing can block storage; the cart still works until the tab closes.
    }
  }, [items]);

  // Keep several open tabs in sync.
  useEffect(() => {
    const onStorage = (event) => event.key === STORAGE_KEY && setItems(loadCart());
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const value = useMemo(() => {
    const lines = items
      .map((item) => ({ ...item, key: lineKey(item), product: findProductById(item.id) }))
      .filter((line) => line.product);

    function add(id, size, qty = 1) {
      const product = findProductById(id);
      if (!product || !product.inStock) {
        showToast("Sorry, this artwork is sold out.");
        return false;
      }
      const chosenSize = product.sizes.includes(size) ? size : product.sizes[0] || "";
      setItems((current) => {
        const existing = current.find((item) => item.id === product.id && item.size === chosenSize);
        if (existing) {
          return current.map((item) =>
            item === existing ? { ...item, qty: Math.min(MAX_QUANTITY, item.qty + qty) } : item,
          );
        }
        return [...current, { id: product.id, size: chosenSize, qty: Math.min(MAX_QUANTITY, qty) }];
      });
      showToast(`${product.name}${chosenSize ? ` (${chosenSize})` : ""} added to your cart`);
      return true;
    }

    function setQuantity(key, qty) {
      const safe = Math.min(MAX_QUANTITY, Math.max(1, qty));
      setItems((current) => current.map((item) => (lineKey(item) === key ? { ...item, qty: safe } : item)));
    }

    function remove(key) {
      setItems((current) => current.filter((item) => lineKey(item) !== key));
    }

    function clear() {
      setItems([]);
    }

    return {
      lines,
      count: lines.reduce((total, line) => total + line.qty, 0),
      subtotal: lines.reduce((total, line) => total + line.product.price * line.qty, 0),
      hasSoldOut: lines.some((line) => !line.product.inStock),
      add,
      setQuantity,
      remove,
      clear,
      maxQuantity: MAX_QUANTITY,
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}
