import { discountPercent, formatPrice } from "../utils/format.js";

export default function Price({ product, large = false }) {
  const off = discountPercent(product);
  return (
    <p className={large ? "price price-large" : "price"}>
      <span className="price-now">{formatPrice(product.price)}</span>
      {off > 0 && (
        <>
          <s className="price-old">
            <span className="sr-only">Was </span>
            {formatPrice(product.oldPrice)}
          </s>
          <span className="price-off">{off}% off</span>
        </>
      )}
    </p>
  );
}
