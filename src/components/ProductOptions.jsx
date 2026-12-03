import { useId, useState } from "react";
import { useCart } from "../utils/cart.jsx";
import { navigate } from "../utils/router.js";
import QuantityPicker from "./QuantityPicker.jsx";

// Size, quantity, "Add to cart" and "Buy now". Used on the product page and in Quick view.
export default function ProductOptions({ product, onDone }) {
  const cart = useCart();
  const id = useId();
  const [size, setSize] = useState(product.sizes[0] || "");
  const [qty, setQty] = useState(1);

  if (!product.inStock) {
    return <p className="notice">This artwork is sold out. Ask us on WhatsApp about something similar.</p>;
  }

  function addToCart() {
    if (cart.add(product.id, size, qty)) onDone?.();
  }

  function buyNow() {
    if (cart.add(product.id, size, qty)) {
      onDone?.();
      navigate("/checkout");
    }
  }

  return (
    <div className="product-options">
      {product.sizes.length > 0 && (
        <div className="field">
          <label htmlFor={`${id}-size`}>Size (inches)</label>
          <select id={`${id}-size`} value={size} onChange={(event) => setSize(event.target.value)}>
            {product.sizes.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      )}
      <div className="field">
        <span className="field-label">Quantity</span>
        <QuantityPicker value={qty} onChange={setQty} max={cart.maxQuantity} />
      </div>
      <div className="button-row">
        <button type="button" className="btn btn-ghost" onClick={addToCart}>
          Add to cart
        </button>
        <button type="button" className="btn" onClick={buyNow}>
          Buy now
        </button>
      </div>
    </div>
  );
}
