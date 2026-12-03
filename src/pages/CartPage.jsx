import { policies } from "../data/policies.js";
import Link from "../components/Link.jsx";
import QuantityPicker from "../components/QuantityPicker.jsx";
import SiteImage from "../components/SiteImage.jsx";
import { useCart } from "../utils/cart.jsx";
import { formatPrice } from "../utils/format.js";
import { productPath } from "../utils/products.js";
import { pageLabel } from "../utils/router.js";
import { usePageMeta } from "../utils/seo.js";
import { deliveryCharge } from "../utils/whatsapp.js";

export function OrderTotals({ subtotal }) {
  const charge = deliveryCharge();
  return (
    <dl className="totals">
      <div>
        <dt>Subtotal</dt>
        <dd>{formatPrice(subtotal)}</dd>
      </div>
      <div>
        <dt>Delivery</dt>
        <dd>{formatPrice(charge)}</dd>
      </div>
      <div className="totals-grand">
        <dt>Total</dt>
        <dd>{formatPrice(subtotal + charge)}</dd>
      </div>
    </dl>
  );
}

export default function CartPage() {
  const cart = useCart();
  const title = pageLabel("/cart", "Your cart");
  usePageMeta(title);

  if (!cart.lines.length) {
    return (
      <section className="section">
        <div className="wrap empty-state">
          <h1>Your cart is empty</h1>
          <p>Find a canvas you love and add it here.</p>
          <Link to="/shop" className="btn">
            Continue shopping
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="wrap">
        <h1>{title}</h1>
        <div className="checkout-layout">
          <ul className="cart-lines">
            {cart.lines.map((line) => (
              <li key={line.key} className="cart-line">
                <SiteImage src={line.product.images[0]} alt="" className="cart-line-image" />
                <div className="cart-line-info">
                  <Link to={productPath(line.product)} className="cart-line-name">
                    {line.product.name}
                  </Link>
                  {line.size && <span>Size: {line.size}</span>}
                  <span>{formatPrice(line.product.price)} each</span>
                  {!line.product.inStock && (
                    <span className="field-error">This artwork is now sold out. Please remove it to continue.</span>
                  )}
                  <div className="cart-line-actions">
                    <QuantityPicker
                      value={line.qty}
                      onChange={(qty) => cart.setQuantity(line.key, qty)}
                      max={cart.maxQuantity}
                      label={`Quantity of ${line.product.name}`}
                    />
                    <button type="button" className="link-button" onClick={() => cart.remove(line.key)}>
                      Remove<span className="sr-only"> {line.product.name}</span>
                    </button>
                  </div>
                </div>
                <strong className="cart-line-total">{formatPrice(line.product.price * line.qty)}</strong>
              </li>
            ))}
          </ul>

          <aside className="summary-box" aria-label="Order summary">
            <h2>Order summary</h2>
            <OrderTotals subtotal={cart.subtotal} />
            {cart.hasSoldOut ? (
              <p className="field-error">Remove sold-out artwork to continue.</p>
            ) : (
              <Link to="/checkout" className="btn btn-block">
                Checkout
              </Link>
            )}
            <p className="small-print">
              You confirm your order with us on WhatsApp.{" "}
              {policies.delivery && <Link to="/policy/delivery">{policies.delivery.title}</Link>}
            </p>
            <Link to="/shop" className="text-link">
              Continue shopping
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
