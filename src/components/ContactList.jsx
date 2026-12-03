import { business } from "../data/business.js";
import { hasValue } from "../utils/helpers.js";
import { greetingMessage, whatsappLink, whatsappReady } from "../utils/whatsapp.js";

// Contact details from business.js. Anything not filled in yet is hidden.
export default function ContactList({ className = "contact-list" }) {
  const items = [];
  if (whatsappReady) {
    items.push(["WhatsApp", <a href={whatsappLink(greetingMessage())} target="_blank" rel="noopener noreferrer">Chat with us</a>]);
  }
  if (hasValue(business.phone)) {
    items.push(["Phone", <a href={`tel:${business.phone.replace(/[^\d+]/g, "")}`}>{business.phone}</a>]);
  }
  if (hasValue(business.email)) {
    items.push(["Email", <a href={`mailto:${business.email}`}>{business.email}</a>]);
  }
  if (hasValue(business.location)) items.push(["Location", business.location]);
  if (hasValue(business.businessHours)) items.push(["Hours", business.businessHours]);
  if (hasValue(business.facebook)) {
    items.push(["Facebook", <a href={business.facebook} target="_blank" rel="noopener noreferrer">Visit our page</a>]);
  }
  if (hasValue(business.instagram)) {
    items.push(["Instagram", <a href={business.instagram} target="_blank" rel="noopener noreferrer">Follow us</a>]);
  }

  if (!items.length) return null;
  return (
    <dl className={className}>
      {items.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}
