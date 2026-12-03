import { business } from "../data/business.js";
import { homepage } from "../data/homepage.js";
import CollectionCard from "../components/CollectionCard.jsx";
import Link from "../components/Link.jsx";
import ProductGrid from "../components/ProductGrid.jsx";
import SectionHeading from "../components/SectionHeading.jsx";
import SiteImage from "../components/SiteImage.jsx";
import { hasValue } from "../utils/helpers.js";
import { allProducts, getCollections, newestFirst } from "../utils/products.js";
import { usePageMeta } from "../utils/seo.js";
import { whatsappLink, whatsappReady } from "../utils/whatsapp.js";

export default function HomePage() {
  usePageMeta(null);
  const { hero = {}, about = {}, whatsappInvite = {} } = homepage;
  const paragraphs = Array.isArray(about.paragraphs) ? about.paragraphs : [];
  const benefits = Array.isArray(homepage.benefits) ? homepage.benefits : [];
  const reviews = (Array.isArray(homepage.testimonials) ? homepage.testimonials : []).filter(
    (item) => item && hasValue(item.name) && hasValue(item.review),
  );
  const collections = getCollections().filter((collection) => collection.count > 0);
  const featured = allProducts.filter((p) => p.featured).slice(0, 8);
  const newArrivals = newestFirst(allProducts.filter((p) => p.isNew)).slice(0, 4);

  return (
    <>
      <section className="hero wrap">
        <div className="hero-text">
          <p className="eyebrow">
            <span lang="ar">{business.arabicName}</span> · {business.tagline}
          </p>
          <h1>{hero.heading}</h1>
          {hero.description && <p className="hero-description">{hero.description}</p>}
          <div className="button-row">
            {hero.buttonText && (
              <Link to="/shop" className="btn">
                {hero.buttonText}
              </Link>
            )}
            {hero.secondButtonText && (
              <Link to="/about" className="btn btn-ghost">
                {hero.secondButtonText}
              </Link>
            )}
          </div>
        </div>
        {hero.image && (
          <div className="hero-art">
            <div className="frame">
              <SiteImage src={hero.image} alt={hero.heading || business.name} eager />
            </div>
          </div>
        )}
      </section>

      {collections.length > 0 && (
        <section className="section section-alt">
          <div className="wrap">
            <SectionHeading title={homepage.collectionsHeading} linkTo="/collections" linkText="All collections" />
            <div className="collection-grid">
              {collections.map((collection) => (
                <CollectionCard key={collection.name} collection={collection} />
              ))}
            </div>
          </div>
        </section>
      )}

      {featured.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHeading title={homepage.featuredHeading} linkTo="/shop" linkText="View all artwork" />
            <ProductGrid products={featured} />
          </div>
        </section>
      )}

      {about.heading && (
        <section className="section section-alt">
          <div className="wrap split">
            <div>
              <h2>{about.heading}</h2>
              {paragraphs[0] && <p>{paragraphs[0]}</p>}
              {about.buttonText && (
                <Link to="/about" className="btn btn-ghost">
                  {about.buttonText}
                </Link>
              )}
            </div>
            {about.image && <SiteImage src={about.image} alt={`About ${business.name}`} className="split-image" />}
          </div>
        </section>
      )}

      {newArrivals.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHeading title={homepage.newArrivalsHeading} linkTo="/shop" linkText="Shop all" />
            <ProductGrid products={newArrivals} />
          </div>
        </section>
      )}

      {benefits.length > 0 && (
        <section className="section section-alt">
          <div className="wrap">
            <SectionHeading title={homepage.benefitsHeading} />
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

      {reviews.length > 0 && (
        <section className="section">
          <div className="wrap">
            <SectionHeading title={homepage.testimonialsHeading} />
            <div className="review-grid">
              {reviews.map((item, i) => (
                <figure key={i} className="review">
                  <blockquote>
                    <p>{item.review}</p>
                  </blockquote>
                  <figcaption>{item.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {whatsappReady && whatsappInvite.heading && (
        <section className="section section-invite">
          <div className="wrap invite">
            <h2>{whatsappInvite.heading}</h2>
            {whatsappInvite.description && <p>{whatsappInvite.description}</p>}
            <a className="btn" href={whatsappLink(whatsappInvite.message || "")} target="_blank" rel="noopener noreferrer">
              {whatsappInvite.buttonText}
            </a>
          </div>
        </section>
      )}
    </>
  );
}
