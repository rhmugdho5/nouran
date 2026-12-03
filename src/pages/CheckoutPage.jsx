import { useRef, useState } from "react";
import { business } from "../data/business.js";
import ContactList from "../components/ContactList.jsx";
import Link from "../components/Link.jsx";
import { useCart } from "../utils/cart.jsx";
import { formatPrice } from "../utils/format.js";
import { IS_DEV } from "../utils/helpers.js";
import { pageLabel } from "../utils/router.js";
import { usePageMeta } from "../utils/seo.js";
import { orderMessage, validateCustomer, whatsappLink, whatsappReady } from "../utils/whatsapp.js";
import { OrderTotals } from "./CartPage.jsx";

const EMPTY_FORM = { name: "", phone: "", address: "", notes: "" };

export default function CheckoutPage() {
  const cart = useCart();
  usePageMeta(pageLabel("/checkout", "Checkout"));
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [reviewing, setReviewing] = useState(false);
  const [sent, setSent] = useState(false);
  const reviewRef = useRef(null);

  if (sent) {
    return (
      <section className="section">
        <div className="wrap empty-state">
          <h1>Almost done</h1>
          <p>
            WhatsApp should now be open with your order. Press send there. Your order is confirmed only when {business.name}{" "}
            replies to confirm availability and delivery.
          </p>
          <div className="button-row button-row-center">
            {cart.lines.length > 0 && (
              <button type="button" className="btn" onClick={cart.clear}>
                I sent it, empty my cart
              </button>
            )}
            <button type="button" className="btn btn-ghost" onClick={() => setSent(false)}>
              Back to my order
            </button>
          </div>
          <Link to="/shop" className="text-link">
            Continue shopping
          </Link>
        </div>
      </section>
    );
  }

  if (!cart.lines.length) {
    return (
      <section className="section">
        <div className="wrap empty-state">
          <h1>Your cart is empty</h1>
          <Link to="/shop" className="btn">
            Continue shopping
          </Link>
        </div>
      </section>
    );
  }

  function update(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
    setReviewing(false);
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validateCustomer(form);
    setErrors(found);
    const firstInvalid = ["name", "phone", "address"].find((field) => found[field]);
    if (firstInvalid) {
      document.getElementById(`checkout-${firstInvalid}`)?.focus();
      return;
    }
    setReviewing(true);
    setTimeout(() => reviewRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 0);
  }

  const fieldProps = (field) => ({
    id: `checkout-${field}`,
    value: form[field],
    onChange: (event) => update(field, event.target.value),
    "aria-invalid": errors[field] ? "true" : undefined,
    "aria-describedby": errors[field] ? `checkout-${field}-error` : undefined,
  });
  const fieldError = (field) =>
    errors[field] ? (
      <span className="field-error" id={`checkout-${field}-error`}>
        {errors[field]}
      </span>
    ) : null;

  const message = reviewing ? orderMessage(cart.lines, form) : "";

  return (
    <section className="section">
      <div className="wrap">
        <h1>{pageLabel("/checkout", "Checkout")}</h1>
        <div className="checkout-layout">
          <div>
            {!whatsappReady && (
              <div className="notice">
                {IS_DEV ? (
                  <p>
                    <strong>Owner note (only shown during npm run dev):</strong> set your WhatsApp number in{" "}
                    <code>src/data/business.js</code> to switch on ordering.
                  </p>
                ) : (
                  <>
                    <p>Online ordering is not available right now. Please contact us to order:</p>
                    <ContactList />
                  </>
                )}
              </div>
            )}

            <form className="checkout-form" onSubmit={handleSubmit} noValidate>
              <div className="field">
                <label htmlFor="checkout-name">Full name *</label>
                <input autoComplete="name" required {...fieldProps("name")} />
                {fieldError("name")}
              </div>
              <div className="field">
                <label htmlFor="checkout-phone">Phone number *</label>
                <input type="tel" autoComplete="tel" inputMode="tel" required {...fieldProps("phone")} />
                {fieldError("phone")}
              </div>
              <div className="field">
                <label htmlFor="checkout-address">Full delivery address *</label>
                <textarea rows="3" autoComplete="street-address" required {...fieldProps("address")} />
                {fieldError("address")}
              </div>
              <div className="field">
                <label htmlFor="checkout-notes">Order notes (optional)</label>
                <textarea rows="2" {...fieldProps("notes")} />
              </div>
              <button type="submit" className="btn" disabled={cart.hasSoldOut}>
                Review order
              </button>
              {cart.hasSoldOut && (
                <p className="field-error">
                  Your cart has sold-out artwork. <Link to="/cart">Go to cart</Link> to remove it.
                </p>
              )}
            </form>

            {reviewing && (
              <div className="order-review" ref={reviewRef}>
                <h2>Review your order</h2>
                <p>This message will open in WhatsApp. Check it, then press send in WhatsApp.</p>
                <pre className="order-message">{message}</pre>
                <p className="notice">
                  Your order is not placed until you send this message and {business.name} replies to confirm it.
                </p>
                {whatsappReady ? (
                  <a
                    className="btn"
                    href={whatsappLink(message)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setSent(true)}
                  >
                    Send order on WhatsApp
                  </a>
                ) : (
                  <button type="button" className="btn" disabled>
                    Send order on WhatsApp
                  </button>
                )}
              </div>
            )}
          </div>

          <aside className="summary-box" aria-label="Your order">
            <h2>Your order</h2>
            <ul className="summary-lines">
              {cart.lines.map((line) => (
                <li key={line.key}>
                  <span>
                    {line.product.name}
                    {line.size ? ` (${line.size})` : ""} × {line.qty}
                  </span>
                  <span>{formatPrice(line.product.price * line.qty)}</span>
                </li>
              ))}
            </ul>
            <OrderTotals subtotal={cart.subtotal} />
            <Link to="/cart" className="text-link">
              Edit cart
            </Link>
          </aside>
        </div>
      </div>
    </section>
  );
}
