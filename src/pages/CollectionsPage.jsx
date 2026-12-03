import CollectionCard from "../components/CollectionCard.jsx";
import { getCollections } from "../utils/products.js";
import { pageLabel } from "../utils/router.js";
import { usePageMeta } from "../utils/seo.js";

export default function CollectionsPage() {
  const title = pageLabel("/collections", "Collections");
  usePageMeta(title);
  return (
    <section className="section">
      <div className="wrap">
        <h1>{title}</h1>
        <div className="collection-grid">
          {getCollections().map((collection) => (
            <CollectionCard key={collection.name} collection={collection} />
          ))}
        </div>
      </div>
    </section>
  );
}
