// =====================================================================
//  PRODUCTS
//  This is the only file you edit to add, change or remove a product.
//
//  id          A unique whole number. Never reuse or change it (carts use it).
//              Give each new product the next number. Higher id = newer.
//  name        Product name. The web address is made from it automatically.
//  price       Price in taka, as a number (no ৳ sign, no commas).
//  oldPrice    OPTIONAL. Higher "before" price. Shows a crossed-out price and
//              "% off". Delete the line when there is no discount.
//  category    Must be written exactly as in categories.js.
//  description A sentence or two about the painting.
//  images      One or more pictures from public/images/products/.
//              The first picture is the main one.
//  sizes       OPTIONAL. List of sizes the customer can pick, in inches.
//  details     OPTIONAL. Extra facts shown as a list on the product page.
//  inStock     true = can be ordered.   false = shows "Sold out".
//  featured    true = shown on the homepage.
//  isNew       true = shows a "New" label and appears in New Arrivals.
//
//  Copy-paste template for a new product (put it before the final  ];  ):
//
//  {
//    id: 9,
//    name: "Painting Name",
//    price: 1500,
//    category: "Abstract Art",
//    description: "Describe the painting here.",
//    images: ["/images/products/painting-name.jpg"],
//    sizes: ["12x16", "16x20"],
//    inStock: true,
//    featured: false,
//    isNew: true,
//  },
//
//  The products below are SAMPLES with placeholder pictures.
//  Replace them with your real paintings.
// =====================================================================

export const products = [
  {
    id: 1,
    name: "Golden Horizon",
    price: 1200,
    oldPrice: 1500,
    category: "Abstract Art",
    description: "Sample listing. Replace with the description of your real painting.",
    images: [
      "/images/products/demo-artwork-1.svg",
      "/images/products/demo-artwork-6.svg",
    ],
    sizes: ["12x16", "16x20", "20x24"],
    details: ["Material: Canvas"],
    inStock: true,
    featured: true,
    isNew: true,
  },
  {
    id: 2,
    name: "Quiet Shapes",
    price: 950,
    category: "Minimalist Art",
    description: "Sample listing. Replace with the description of your real painting.",
    images: ["/images/products/demo-artwork-2.svg"],
    sizes: ["12x16", "16x20"],
    inStock: true,
    featured: true,
    isNew: false,
  },
  {
    id: 3,
    name: "Garden Light",
    price: 1800,
    oldPrice: 2200,
    category: "Floral & Botanical",
    description: "Sample listing. Replace with the description of your real painting.",
    images: ["/images/products/demo-artwork-3.svg"],
    sizes: ["16x20", "20x24"],
    inStock: true,
    featured: true,
    isNew: true,
  },
  {
    id: 4,
    name: "Calligraphy Study",
    price: 2500,
    category: "Islamic Calligraphy",
    description: "Sample listing. Replace with the description of your real painting.",
    images: ["/images/products/demo-artwork-4.svg"],
    sizes: ["16x20", "24x30"],
    inStock: true,
    featured: true,
    isNew: false,
  },
  {
    id: 5,
    name: "Evening Valley",
    price: 3200,
    category: "Nature & Landscape",
    description: "Sample listing. Replace with the description of your real painting.",
    images: ["/images/products/demo-artwork-5.svg"],
    sizes: ["20x24", "24x30"],
    inStock: false,
    featured: true,
    isNew: false,
  },
  {
    id: 6,
    name: "Terracotta Fields",
    price: 1500,
    category: "Abstract Art",
    description: "Sample listing. Replace with the description of your real painting.",
    images: ["/images/products/demo-artwork-6.svg"],
    sizes: ["12x16", "16x20"],
    inStock: true,
    featured: false,
    isNew: true,
  },
  {
    id: 7,
    name: "Fern Study",
    price: 1100,
    category: "Floral & Botanical",
    description: "Sample listing. Replace with the description of your real painting.",
    images: ["/images/products/demo-artwork-7.svg"],
    sizes: ["12x16"],
    inStock: true,
    featured: false,
    isNew: true,
  },
  {
    id: 8,
    name: "Custom Commission",
    price: 2000,
    category: "Custom Canvas Art",
    description:
      "Starting price for a canvas made for your space. Tell us the size, colours and subject on WhatsApp and we will confirm the final price.",
    images: ["/images/products/demo-artwork-8.svg"],
    sizes: ["16x20", "20x24", "24x30"],
    inStock: true,
    featured: false,
    isNew: false,
  },
];
