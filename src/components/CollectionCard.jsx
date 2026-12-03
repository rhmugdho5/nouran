import { business } from "../data/business.js";
import { countLabel } from "../utils/format.js";
import { shopPath } from "../utils/products.js";
import Link from "./Link.jsx";
import SiteImage from "./SiteImage.jsx";

// collection = { name, count, image } from getCollections()
export default function CollectionCard({ collection }) {
  return (
    <Link to={shopPath(collection.name)} className="collection-card">
      {collection.image ? (
        <SiteImage src={collection.image} alt="" />
      ) : (
        <span className="collection-empty" lang="ar" aria-hidden="true">
          {business.arabicName}
        </span>
      )}
      <span className="collection-label">
        <span className="collection-name">{collection.name}</span>
        <span className="collection-count">{collection.count ? countLabel(collection.count) : "Coming soon"}</span>
      </span>
    </Link>
  );
}
