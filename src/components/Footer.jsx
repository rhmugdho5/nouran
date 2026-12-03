import { business } from "../data/business.js";
import { footerMenus } from "../data/navigation.js";
import ContactList from "./ContactList.jsx";
import Link from "./Link.jsx";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <p className="footer-logo">
            <span lang="ar">{business.arabicName}</span> {business.name}
          </p>
          <p className="footer-tagline">{business.tagline}</p>
          <p>{business.description}</p>
        </div>

        {footerMenus.map((menu) => (
          <nav key={menu.heading} aria-label={menu.heading}>
            <h2>{menu.heading}</h2>
            <ul>
              {(menu.links || []).map((link) => (
                <li key={link.path + link.label}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2>Contact</h2>
          <ContactList className="contact-list contact-list-compact" />
        </div>
      </div>
      <div className="wrap footer-bottom">
        © {new Date().getFullYear()} {business.name} · {business.tagline}
      </div>
    </footer>
  );
}
