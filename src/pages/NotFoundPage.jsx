import Link from "../components/Link.jsx";
import { usePageMeta } from "../utils/seo.js";

export default function NotFoundPage() {
  usePageMeta("Page not found");
  return (
    <section className="section">
      <div className="wrap empty-state">
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        <Link to="/" className="btn">
          Go to the homepage
        </Link>
      </div>
    </section>
  );
}
