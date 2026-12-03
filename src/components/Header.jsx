import { useEffect, useState } from "react";
import { business } from "../data/business.js";
import { mainMenu } from "../data/navigation.js";
import { useCart } from "../utils/cart.jsx";
import { isCurrentPath } from "../utils/router.js";
import Link from "./Link.jsx";
import SiteImage from "./SiteImage.jsx";

export default function Header({ path }) {
  const { count } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close the mobile menu when the page changes or Escape is pressed.
  useEffect(() => setMenuOpen(false), [path]);
  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="site-header">
      <div className="wrap header-bar">
        <Link to="/" className="brand" aria-label={`${business.name} home`}>
          <SiteImage src={business.logo} alt="" className="brand-logo" width="44" height="44" eager />
          <span className="brand-arabic" lang="ar">
            {business.arabicName}
          </span>
          <span className="brand-name">{business.name}</span>
        </Link>

        <nav id="main-menu" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Main">
          <ul>
            {mainMenu.map((item) => (
              <li key={item.path + item.label}>
                <Link to={item.path} aria-current={isCurrentPath(item.path, path) ? "page" : undefined}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <Link to="/cart" className="cart-link" aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}>
            <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
              <path
                d="M6 7h12l1 13H5L6 7Zm3 0V6a3 3 0 0 1 6 0v1"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span className="cart-text">Cart</span>
            <span className="cart-count">{count}</span>
          </Link>
          <button
            type="button"
            className="menu-button"
            aria-expanded={menuOpen}
            aria-controls="main-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
