import { useState } from "react";
import Modal from "./Modal.jsx";
import SiteImage from "./SiteImage.jsx";

// Main picture + small thumbnails. Click the main picture to enlarge it.
export default function ProductGallery({ product }) {
  const images = product.images.length ? product.images : [""];
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const many = images.length > 1;
  const altFor = (i) => `${product.name}${product.category ? `, ${product.category}` : ""}${many ? `, picture ${i + 1} of ${images.length}` : ""}`;
  const step = (change) => setIndex((current) => (current + change + images.length) % images.length);

  return (
    <div className="gallery">
      <button type="button" className="gallery-main" onClick={() => setZoomed(true)} aria-label={`Enlarge picture of ${product.name}`}>
        <SiteImage src={images[index]} alt={altFor(index)} eager />
        <span className="badges">
          {product.isNew && <span className="badge badge-new">New</span>}
          {!product.inStock && <span className="badge badge-sold">Sold out</span>}
        </span>
      </button>

      {many && (
        <div className="gallery-thumbs">
          {images.map((src, i) => (
            <button
              type="button"
              key={src + i}
              className={i === index ? "is-active" : ""}
              aria-pressed={i === index}
              aria-label={`Show picture ${i + 1}`}
              onClick={() => setIndex(i)}
            >
              <SiteImage src={src} alt="" />
            </button>
          ))}
        </div>
      )}

      {zoomed && (
        <Modal label={`${product.name}, enlarged`} onClose={() => setZoomed(false)} className="lightbox">
          <SiteImage src={images[index]} alt={altFor(index)} eager />
          {many && (
            <div className="lightbox-nav">
              <button type="button" className="btn btn-sm" onClick={() => step(-1)}>
                ← Previous
              </button>
              <span>
                {index + 1} / {images.length}
              </span>
              <button type="button" className="btn btn-sm" onClick={() => step(1)}>
                Next →
              </button>
            </div>
          )}
        </Modal>
      )}
    </div>
  );
}
