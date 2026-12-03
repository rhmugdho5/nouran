import { useCart } from "../utils/cart.jsx";
import { productPath } from "../utils/products.js";
import Link from "./Link.jsx";
import Price from "./Price.jsx";
import SiteImage from "./SiteImage.jsx";

export default function ProductCard({ product, onQuickView }) {
  const cart = useCart();
  const path = productPath(product);

  return (
    <article className="product-card">
      <Link to={path} className="product-thumb" tabIndex={-1} aria-hidden="true">
        <SiteImage src={product.images[0]} alt={product.category ? `${product.name}, ${product.category}` : product.name} />
        <span className="badges">
          {product.isNew && <span className="badge badge-new">New</span>}
          {!product.inStock && <span className="badge badge-sold">Sold out</span>}
        </span>
      </Link>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3 className="product-name">
          <Link to={path}>{product.name}</Link>
        </h3>
        <Price product={product} />
        <div className="product-actions">
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => onQuickView(product)}>
            Quick view<span className="sr-only">: {product.name}</span>
          </button>
          <button
            type="button"
            className="btn btn-sm"
            disabled={!product.inStock}
            onClick={() => cart.add(product.id, product.sizes[0], 1)}
          >
            {product.inStock ? "Add to cart" : "Sold out"}
            {product.inStock && <span className="sr-only">: {product.name}</span>}
          </button>
        </div>
      </div>
    </article>
  );
}
