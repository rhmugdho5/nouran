// =====================================================================
//  BUSINESS INFORMATION
//  Your shop's name, contact details, social links and delivery charge.
//  Change a value, save the file, and every page of the website updates.
//
//  Anything that still contains XXXX, example.com or yourpage is treated
//  as "not set yet": the website hides it, and `npm run check` reminds you.
// =====================================================================

export const business = {
  name: "NOURAN",
  arabicName: "نوران",
  tagline: "Everything Illuminated",

  // One or two sentences about the shop. Google and link previews show this.
  description:
    "Nouran sells canvas art for homes in Bangladesh. Browse the collection and order on WhatsApp.",

  logo: "/images/brand/nouran-logo.png",
  favicon: "/favicon.png",

  // Picture shown when someone shares your website link on Facebook or WhatsApp.
  // Best size: 1200 x 630 pixels.
  shareImage: "/images/banners/share-image.jpg",

  // WhatsApp number that receives orders.
  // Country code + number, digits only. Example: "8801712345678"
  whatsapp: "8801916788917",
  email: "nouranilluminated@gmail.com",
  phone: "+880 1916-788917",

  // Full links to your pages. Leave as "" to hide one.
  facebook: "https://www.facebook.com/nouranilluminated",
  //instagram: "https://instagram.com/yourpage",

  currency: "BDT",
  currencySymbol: "৳",

  // Added once to every order (not per item).
  //deliveryCharge: 100,
  location: "Dhaka, Bangladesh",
  businessHours: "Saturday – Friday, 10 AM – 10 PM",

  // Your live website address. Change this only if you rename the
  // GitHub repository or buy your own domain.
  websiteUrl: "https://rhmugdho5.github.io/nouran/",
};
