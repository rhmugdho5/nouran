// WhatsApp links and the order message. Nothing is sent automatically:
// the customer sees the message in WhatsApp and presses send themselves.

import { business } from "../data/business.js";
import { formatPrice } from "./format.js";
import { normalizeWhatsAppNumber, titleCase } from "./helpers.js";

export const whatsappNumber = normalizeWhatsAppNumber(business.whatsapp);
export const whatsappReady = whatsappNumber !== "";

const shopName = titleCase(business.name);

export function deliveryCharge() {
  const charge = Number(business.deliveryCharge);
  return Number.isFinite(charge) && charge > 0 ? charge : 0;
}

export function whatsappLink(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

// Full web address of a page on this website (works locally and online).
export function pageUrl(path) {
  return `${window.location.origin}${window.location.pathname}#${path}`;
}

export function greetingMessage() {
  return `Hello ${shopName}! I have a question.`;
}

export function productQuestionMessage(product) {
  return `Hello ${shopName}! I have a question about "${product.name}".\n${pageUrl(`/product/${product.slug}`)}`;
}

export function contactMessage(name, message) {
  return `Hello ${shopName}! I'm ${name}.\n\n${message}`;
}

// The order text the customer sends. `lines` come from the cart.
export function orderMessage(lines, customer) {
  const subtotal = lines.reduce((total, line) => total + line.product.price * line.qty, 0);
  const delivery = deliveryCharge();
  const items = lines
    .map((line, index) =>
      [
        `${index + 1}. ${line.product.name}${line.size ? ` (Size: ${line.size})` : ""}`,
        `   Quantity: ${line.qty}`,
        `   Unit Price: ${formatPrice(line.product.price)}`,
        `   Total: ${formatPrice(line.product.price * line.qty)}`,
      ].join("\n"),
    )
    .join("\n\n");

  return [
    `Hello ${shopName}! I would like to place an order.`,
    "",
    "CUSTOMER INFORMATION",
    `Name: ${customer.name.trim()}`,
    `Phone: ${customer.phone.trim()}`,
    `Address: ${customer.address.trim()}`,
    "",
    "ORDER DETAILS",
    items,
    "",
    "ORDER SUMMARY",
    `Subtotal: ${formatPrice(subtotal)}`,
    `Delivery Charge: ${formatPrice(delivery)}`,
    `Grand Total: ${formatPrice(subtotal + delivery)}`,
    "",
    `Additional Notes: ${customer.notes.trim() || "None"}`,
    "",
    "Please confirm availability and delivery details.",
    "",
    "Thank you!",
  ].join("\n");
}

// Returns an object of error messages; empty when everything is fine.
export function validateCustomer(customer) {
  const errors = {};
  if (customer.name.trim().length < 2) errors.name = "Please enter your name.";
  const digits = customer.phone.replace(/\D/g, "");
  if (!/^\+?[\d\s()-]+$/.test(customer.phone.trim()) || digits.length < 10 || digits.length > 15) {
    errors.phone = "Please enter a valid phone number, e.g. 01712345678.";
  }
  if (customer.address.trim().length < 10) errors.address = "Please enter your full delivery address.";
  return errors;
}
