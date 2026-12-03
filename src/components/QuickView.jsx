import { productPath } from "../utils/products.js";
import Link from "./Link.jsx";
import Modal from "./Modal.jsx";
import Price from "./Price.jsx";
import ProductOptions from "./ProductOptions.jsx";
import SiteImage from "./SiteImage.jsx";

export default function QuickView({ product, onClose }) {
  return (
    <Modal label={`Quick view: ${product.name}`} onClose={onClose} className="quick-view">
      <div className="quick-view-grid">
        <div className="quick-view-image">
          <SiteImage src={product.images[0]} alt={product.category ? `${product.name}, ${product.category}` : product.name} eager />
        </div>
        <div className="quick-view-info">
          <p className="product-category">{product.category}</p>
          <h2>{product.name}</h2>
          <Price product={product} large />
          {product.description && <p>{product.description}</p>}
          <ProductOptions product={product} onDone={onClose} />
          <Link to={productPath(product)} className="text-link" onClick={onClose}>
            View full details
          </Link>
        </div>
      </div>
    </Modal>
  );
}
