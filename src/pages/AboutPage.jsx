import { business } from "../data/business.js";
import { homepage } from "../data/homepage.js";
import Link from "../components/Link.jsx";
import SiteImage from "../components/SiteImage.jsx";
import { pageLabel } from "../utils/router.js";
import { usePageMeta } from "../utils/seo.js";

// Uses the "about" and "benefits" content from homepage.js.
export default function AboutPage() {
  usePageMeta(pageLabel("/about", "About Us"));
  const about = homepage.about || {};
  const paragraphs = Array.isArray(about.paragraphs) ? about.paragraphs : [];
  const benefits = Array.isArray(homepage.benefits) ? homepage.benefits : [];

  return (
    <>
      <section className="section">
        <div className="wrap split">
          <div>
            <p className="eyebrow">{pageLabel("/about", "About Us")}</p>
            <h1>{about.heading}</h1>
            {paragraphs.map((text, i) => (
              <p key={i}>{text}</p>
            ))}
            <Link to="/shop" className="btn">
              {homepage.hero?.buttonText || "Explore the collection"}
            </Link>
          </div>
          {about.image && <SiteImage src={about.image} alt={`About ${business.name}`} className="split-image" eager />}
        </div>
      </section>

      {benefits.length > 0 && (
        <section className="section section-alt">
          <div className="wrap">
            <h2>{homepage.benefitsHeading}</h2>
            <div className="benefit-grid">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="benefit">
                  <h3>{benefit.title}</h3>
                  <p>{benefit.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
