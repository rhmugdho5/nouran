import { useState } from "react";
import ContactList from "../components/ContactList.jsx";
import { IS_DEV } from "../utils/helpers.js";
import { pageLabel } from "../utils/router.js";
import { usePageMeta } from "../utils/seo.js";
import { contactMessage, whatsappLink, whatsappReady } from "../utils/whatsapp.js";

export default function ContactPage() {
  const title = pageLabel("/contact", "Contact");
  usePageMeta(title);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (!name.trim() || !message.trim()) {
      setError("Please enter your name and a message.");
      return;
    }
    setError("");
    window.open(whatsappLink(contactMessage(name.trim(), message.trim())), "_blank", "noopener");
  }

  return (
    <section className="section">
      <div className="wrap split split-top">
        <div>
          <h1>{title}</h1>
          <p>We would love to hear from you. Ask about a painting, a custom size or your order.</p>
          <ContactList />
        </div>

        {whatsappReady ? (
          <form className="contact-form" onSubmit={handleSubmit} noValidate>
            <h2>Send us a message on WhatsApp</h2>
            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <input id="contact-name" autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" rows="5" value={message} onChange={(event) => setMessage(event.target.value)} />
            </div>
            {error && (
              <p className="field-error" role="alert">
                {error}
              </p>
            )}
            <button type="submit" className="btn">
              Open WhatsApp
            </button>
          </form>
        ) : (
          IS_DEV && (
            <p className="notice">
              <strong>Owner note (only shown during npm run dev):</strong> the WhatsApp message form appears here once you set
              your number in <code>src/data/business.js</code>.
            </p>
          )
        )}
      </div>
    </section>
  );
}
