import { useEffect } from "react";
import Link from "../components/Link.jsx";
import Price from "../components/Price.jsx";
import ProductGallery from "../components/ProductGallery.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import ProductOptions from "../components/ProductOptions.jsx";
import { policies } from "../data/policies.js";
import { formatPrice } from "../utils/format.js";
import { allProducts, findProductBySlug, productPath, shopPath } from "../utils/products.js";
import { navigate, pageLabel } from "../utils/router.js";
import { productStructuredData, usePageMeta, useStructuredData } from "../utils/seo.js";
import { deliveryCharge, productQuestionMessage, whatsappLink, whatsappReady } from "../utils/whatsapp.js";

export default function ProductPage({ slug }) {
  const product = findProductBySlug(slug);
  usePageMeta(product ? product.name : "Artwork not found", product?.description);
  useStructuredData(product ? productStructuredData(product) : null);

  // If the product was renamed, update the address to the new name.
  useEffect(() => {
    if (product && slug !== product.slug) navigate(productPath(product), { replace: true });
  }, [product, slug]);

  if (!product) {
    return (
      <section className="section">
        <div className="wrap empty-state">
          <h1>Artwork not found</h1>
          <p>This artwork may have been removed or renamed.</p>
          <Link to="/shop" className="btn">
            Back to {pageLabel("/shop", "Shop")}
          </Link>
        </div>
      </section>
    );
  }

  const related = allProducts.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
  const charge = deliveryCharge();

  return (
    <section className="section">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <ol>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/shop">{pageLabel("/shop", "Shop")}</Link>
            </li>
            {product.category && (
              <li>
                <Link to={shopPath(product.category)}>{product.category}</Link>
              </li>
            )}
            <li aria-current="page">{product.name}</li>
          </ol>
        </nav>

        <div className="product-layout">
          <ProductGallery product={product} />

          <div className="product-summary">
            {product.category && (
              <Link to={shopPath(product.category)} className="product-category">
                {product.category}
              </Link>
            )}
            <h1>{product.name}</h1>
            <Price product={product} large />
            <p className={product.inStock ? "stock stock-in" : "stock stock-out"}>
              {product.inStock ? "In stock" : "Sold out"}
            </p>
            {product.description && <p className="product-description">{product.description}</p>}
            {product.details.length > 0 && (
              <ul className="product-details">
                {product.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            )}

            <ProductOptions product={product} />

            <div className="product-help">
              {whatsappReady && (
                <a href={whatsappLink(productQuestionMessage(product))} target="_blank" rel="noopener noreferrer" className="text-link">
                  Ask about this artwork on WhatsApp
                </a>
              )}
              <p>
                {charge > 0 ? `Delivery charge: ${formatPrice(charge)} per order. ` : ""}
                {policies.delivery && <Link to="/policy/delivery">{policies.delivery.title}</Link>}
              </p>
            </div>
          </div>
        </div>

        {related.length > 0 && (
          <div className="related">
            <h2>You may also like</h2>
            <ProductGrid products={related} />
          </div>
        )}
      </div>
    </section>
  );
}
