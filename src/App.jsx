import { useEffect, useRef } from "react";
import DataWarnings from "./components/DataWarnings.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import Toast from "./components/Toast.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import CheckoutPage from "./pages/CheckoutPage.jsx";
import CollectionsPage from "./pages/CollectionsPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import PolicyPage from "./pages/PolicyPage.jsx";
import ProductPage from "./pages/ProductPage.jsx";
import ShopPage from "./pages/ShopPage.jsx";
import { useRoute } from "./utils/router.js";

// Picks the page for the current address, e.g. #/shop -> ShopPage.
function pageFor(path, query) {
  const [section, param] = path.split("/").filter(Boolean);
  switch (section) {
    case undefined:
      return <HomePage />;
    case "shop":
      return <ShopPage category={query.get("category") || ""} />;
    case "collections":
      return <CollectionsPage />;
    case "product":
      return <ProductPage slug={param} />;
    case "cart":
      return <CartPage />;
    case "checkout":
      return <CheckoutPage />;
    case "about":
      return <AboutPage />;
    case "contact":
      return <ContactPage />;
    case "policy":
      return <PolicyPage policyKey={param} />;
    default:
      return <NotFoundPage />;
  }
}

export default function App() {
  const { path, query } = useRoute();
  const mainRef = useRef(null);
  const firstRender = useRef(true);

  // New page: scroll to the top and move keyboard focus to the content.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [path]);

  function skipToContent(event) {
    event.preventDefault();
    mainRef.current?.focus();
  }

  return (
    <>
      <a className="skip-link" href="#main" onClick={skipToContent}>
        Skip to content
      </a>
      <Header path={path} />
      <main id="main" ref={mainRef} tabIndex={-1} key={path}>
        {pageFor(path, query)}
      </main>
      <Footer />
      <Toast />
      {/* The yellow data-check panel only exists during `npm run dev`. */}
      {process.env.NODE_ENV !== "production" && <DataWarnings />}
    </>
  );
}
