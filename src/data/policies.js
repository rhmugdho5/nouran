// =====================================================================
//  POLICIES
//  Each policy has a title and its text. Write the text between the
//  backticks ` `. Simple formatting:
//    - an empty line starts a new paragraph
//    - a line starting with "## " becomes a small heading
//    - lines starting with "- " become a bullet list
//  ${...} inserts a value from business.js, so the delivery charge and
//  contact details are always the same as everywhere else on the site.
//
//  Text inside [square brackets] is a gap for YOU to fill in with your
//  real rules. `npm run check` lists every gap that is left.
//  To add a new policy, copy a block and give it a new key (e.g. "custom").
//  Its page will be  #/policy/custom ; add a link in navigation.js.
// =====================================================================

import { business } from "./business.js";

export const policies = {
  privacy: {
    title: "Privacy Policy",
    content: `
This website does not have customer accounts and does not store your personal details on a server.

## Your cart
Your cart is saved in your own browser so it is still there when you come back. You can empty it at any time from the cart page.

## When you place an order
The details you type at checkout (name, phone number, address and notes) are turned into a WhatsApp message on your own device. Nothing is sent to ${business.name} until you press send in WhatsApp.

We use these details only to confirm, deliver and support your order.

## Other services
- WhatsApp handles the messages you send us, under its own privacy policy.
- The website is hosted on GitHub Pages and uses Google Fonts, which may record basic technical information such as your IP address.
- This website does not use advertising or tracking cookies.

## Contact
Questions about your data? Email ${business.email} or call ${business.phone}.
`,
  },

  terms: {
    title: "Terms & Conditions",
    content: `
## Orders
You place an order by sending us the order message on WhatsApp. Your order is confirmed only when ${business.name} replies to confirm availability, the final price and delivery details.

## Prices
All prices are in ${business.currency} (${business.currencySymbol}). The price we confirm on WhatsApp is the final price.

## Colours
Colours can look slightly different on your screen than in real life.

## Custom artwork
Custom canvases are discussed and agreed on WhatsApp before we start. [Add your rules for custom orders, for example whether an advance payment is needed.]

## Payment
[Add how customers pay, for example cash on delivery or mobile banking.]
`,
  },

  delivery: {
    title: "Delivery Information",
    content: `
## Delivery charge
${business.currencySymbol}${business.deliveryCharge} per order. It is added to your total at checkout.

## Where we deliver
[Add the areas you deliver to.]

## Delivery time
[Add your usual delivery time.]

We confirm your address and delivery date with you on WhatsApp before sending your order.
`,
  },

  returns: {
    title: "Return & Refund Policy",
    content: `
## Damaged on arrival
If your canvas arrives damaged, message us on WhatsApp within [number] days with photos and we will help.

## Returns and refunds
[Add your return and refund rules: how many days, what condition the item must be in, and who pays for return delivery.]
`,
  },
};
