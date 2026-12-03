import { useState } from "react";
import ProductCard from "./ProductCard.jsx";
import QuickView from "./QuickView.jsx";

export default function ProductGrid({ products }) {
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  return (
    <>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onQuickView={setQuickViewProduct} />
        ))}
      </div>
      {quickViewProduct && <QuickView product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />}
    </>
  );
}
