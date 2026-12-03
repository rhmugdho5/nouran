// =====================================================================
//  HOMEPAGE CONTENT
//  Sections appear on the homepage in the same order as in this file.
//  The "about" block is also used on the About Us page.
// =====================================================================

export const homepage = {
  // 1. Big banner at the top of the homepage
  hero: {
    heading: "Art That Makes Every Space Feel Like Home.",
    description:
      "Discover thoughtfully selected canvas art designed to bring warmth, character, and inspiration into your everyday spaces.",
    image: "/images/banners/hero.jpg",
    buttonText: "Explore Collection",
    secondButtonText: "Discover Our Story",
  },

  // 2. Collection tiles. The picture for each collection is taken
  //    automatically from the first product in that category.
  collectionsHeading: "Shop by Collection",

  // 3. Products marked  featured: true  in products.js
  featuredHeading: "Featured Artwork",

  // 4. Products marked  isNew: true  in products.js (hidden when there are none)
  newArrivalsHeading: "New Arrivals",

  // 5. About section. The homepage shows the heading and first paragraph;
  //    the About Us page shows everything.
  about: {
    heading: "Bringing Spaces to Life, One Canvas at a Time.",
    paragraphs: [
      "Nouran began with a simple belief: the walls around us should reflect who we are.",
      "Every canvas is chosen for warmth, character and the quiet way art changes a room.",
      "Every order begins with a conversation on WhatsApp, so you can ask about sizes, colours and delivery before you decide.",
    ],
    image: "/images/about/about.jpg",
    buttonText: "Read Our Story",
  },

  // 6. "Why choose us" boxes (also shown on the About Us page)
  benefitsHeading: "Why Choose Nouran?",
  benefits: [
    {
      title: "Beautiful Canvas Art",
      description: "Every piece is canvas art, chosen to bring warmth and character to your walls.",
    },
    {
      title: "Easy WhatsApp Ordering",
      description: "Talk to us directly and confirm every detail before you pay.",
    },
    {
      title: "Custom Artwork",
      description: "Ask for a size, colour palette or subject made for your space.",
    },
    {
      title: "Delivery",
      description: "We bring your canvas to your door. The delivery charge is shown in your cart before you order.",
    },
  ],

  // 7. Customer reviews. Only add REAL reviews from real customers.
  //    While this list is empty, the section is hidden.
  //    Example:  { name: "Ayesha, Dhaka", review: "The canvas looks even better in person." },
  testimonialsHeading: "What Our Customers Say",
  testimonials: [],

  // 8. Invitation at the bottom of the homepage. The button opens WhatsApp
  //    with the message below already typed.
  whatsappInvite: {
    heading: "New Paintings, First",
    description: "Message us on WhatsApp and we will tell you when new canvases arrive.",
    buttonText: "Message Us on WhatsApp",
    message: "Hello Nouran! Please tell me when new paintings arrive.",
  },
};
