// =====================================================================
//  NAVIGATION
//  Menu links at the top of every page and link lists in the footer.
//  "label" is the text people see. "path" is the page it opens.
//
//  Pages that exist:
//    "/"                 Home
//    "/shop"             Shop (all products)
//    "/shop?category=Abstract Art"   Shop showing one category
//    "/collections"      Collections
//    "/about"            About Us
//    "/contact"          Contact
//    "/cart"             Cart
//    "/policy/privacy"   A policy from policies.js (privacy, terms, delivery, returns)
//  A full web address (starting with https://) opens in a new tab.
//
//  The label you give a page here is also used as that page's heading.
// =====================================================================

export const mainMenu = [
  { label: "Home", path: "/" },
  { label: "Shop", path: "/shop" },
  { label: "Collections", path: "/collections" },
  { label: "About Us", path: "/about" },
  { label: "Contact", path: "/contact" },
];

export const footerMenus = [
  {
    heading: "Explore",
    links: [
      { label: "Shop", path: "/shop" },
      { label: "Collections", path: "/collections" },
      { label: "About Us", path: "/about" },
      { label: "Contact", path: "/contact" },
    ],
  },
  {
    heading: "Information",
    links: [
      { label: "Delivery Information", path: "/policy/delivery" },
      { label: "Return & Refund Policy", path: "/policy/returns" },
      { label: "Privacy Policy", path: "/policy/privacy" },
      { label: "Terms & Conditions", path: "/policy/terms" },
    ],
  },
];
