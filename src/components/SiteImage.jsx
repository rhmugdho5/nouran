import { useEffect, useState } from "react";
import { business } from "../data/business.js";
import { cleanImagePath } from "../utils/helpers.js";

// Shows an image from public/images. If the file is missing, the logo is
// shown instead and a warning explains which path is wrong.
export default function SiteImage({ src, alt = "", className = "", eager = false, ...rest }) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  const url = cleanImagePath(src);
  if (!url || failed) {
    return (
      <img
        src={cleanImagePath(business.logo)}
        alt={alt}
        className={`${className} image-fallback`.trim()}
        decoding="async"
        {...rest}
      />
    );
  }

  function handleError() {
    console.warn(`Image not found: "${src}". Check the file name and folder in public/images (capital letters matter).`);
    window.dispatchEvent(new CustomEvent("nouran:missing-image", { detail: src }));
    setFailed(true);
  }

  return (
    <img
      src={url}
      alt={alt}
      className={className || undefined}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      onError={handleError}
      {...rest}
    />
  );
}
