# NOURAN Content Guide

Everything you normally change lives in **six files** inside `src/data/`.
You never need to open `components/`, `pages/`, `styles/` or `utils/` to update the shop.

| I want to change…                                   | Open this file             |
| --------------------------------------------------- | -------------------------- |
| Shop name, WhatsApp, phone, email, delivery charge  | `src/data/business.js`     |
| Homepage text, About Us text, reviews               | `src/data/homepage.js`     |
| Products (add, edit, remove, prices, sold out)      | `src/data/products.js`     |
| Categories and the Shop price filter                | `src/data/categories.js`   |
| Privacy, terms, delivery and return policies        | `src/data/policies.js`     |
| Menu links and footer links                         | `src/data/navigation.js`   |
| Pictures                                            | `public/images/` (see `IMAGE_GUIDE.md`) |

The routine is always the same: **open the file → change the text → save → check the preview → publish.**

---

## Before you start: four rules for editing data files

These files are JavaScript, but you only ever change values. Keep these rules and nothing breaks:

1. **Text goes inside quotes:** `name: "Golden Sunset",`
2. **Numbers and true/false have no quotes:** `price: 1500,` and `inStock: true,`
3. **Every line inside `{ }` ends with a comma.**
4. **Spelling and capital letters must match exactly**, for example a product's `category` and the name in `categories.js`, or an image path and the real file name.

If you make a mistake, `npm run check` (or the yellow box during `npm run dev`) tells you the file, the product and what to fix. See [Checking your changes](#checking-your-changes).

---

## 1. Change the business name, contact details and WhatsApp number

Open `src/data/business.js`. This is the real file:

```javascript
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
  whatsapp: "8801XXXXXXXXX",
  email: "hello@example.com",
  phone: "+880 1XXX-XXXXXX",

  // Full links to your pages. Leave as "" to hide one.
  facebook: "https://facebook.com/yourpage",
  instagram: "https://instagram.com/yourpage",

  currency: "BDT",
  currencySymbol: "৳",

  // Added once to every order (not per item).
  deliveryCharge: 100,
  location: "Dhaka, Bangladesh",
  businessHours: "Saturday – Thursday, 10 AM – 10 PM",

  // Your live website address. Change this only if you rename the
  // GitHub repository or buy your own domain.
  websiteUrl: "https://rhmugdho5.github.io/nouran/",
};
```

### The WhatsApp number (most important)

Orders are sent to this number. If your number is **01712-345678**, write:

```javascript
  whatsapp: "8801712345678",
```

That is `880` (Bangladesh) + your number without the first `0`. Writing `"01712345678"` or `"+880 1712-345678"` also works; the website converts it.

**Until you set a real number, the ordering buttons are switched off**, so customers can never send an order to a fake number.

### Example values are hidden automatically

Anything still containing `XXXX`, `example.com` or `yourpage` is treated as **not set**. The website hides it (no fake email in the footer, no dead Facebook link) and `npm run check` reminds you. Set a value to `""` to hide it on purpose:

```javascript
  instagram: "",
```

### Other things this file controls

- `name`, `arabicName` and `tagline` appear in the header, the footer, browser tabs, link previews and WhatsApp messages.
- `deliveryCharge` is used in the cart, checkout, the WhatsApp order message and the Delivery policy. Change it here once and it updates everywhere.
- `location` and `businessHours` appear on the Contact page and in the footer.

---

## 2. Change homepage headings and paragraphs

Open `src/data/homepage.js`. Sections appear on the homepage in the same order as in the file.

**Top banner (hero):**

```javascript
  hero: {
    heading: "Art That Makes Every Space Feel Like Home.",
    description:
      "Discover thoughtfully selected canvas art designed to bring warmth, character, and inspiration into your everyday spaces.",
    image: "/images/banners/hero.jpg",
    buttonText: "Explore Collection",
    secondButtonText: "Discover Our Story",
  },
```

**Section headings** are single lines:

```javascript
  collectionsHeading: "Shop by Collection",
  featuredHeading: "Featured Artwork",
  newArrivalsHeading: "New Arrivals",
```

**About text.** The homepage shows the heading and the **first** paragraph. The **About Us page** shows all of them. Add or remove paragraphs freely; each one is a text in quotes followed by a comma:

```javascript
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
```

**"Why choose us" boxes** (also shown on the About Us page):

```javascript
  benefitsHeading: "Why Choose Nouran?",
  benefits: [
    {
      title: "Beautiful Canvas Art",
      description: "Every piece is canvas art, chosen to bring warmth and character to your walls.",
    },
    ...
  ],
```

**Customer reviews.** Only add real reviews from real customers. While the list is empty, the section is hidden. To add one:

```javascript
  testimonials: [
    { name: "Ayesha, Dhaka", review: "The canvas looks even better in person." },
  ],
```

**WhatsApp invitation** at the bottom of the homepage. It only appears once your WhatsApp number is set:

```javascript
  whatsappInvite: {
    heading: "New Paintings, First",
    description: "Message us on WhatsApp and we will tell you when new canvases arrive.",
    buttonText: "Message Us on WhatsApp",
    message: "Hello Nouran! Please tell me when new paintings arrive.",
  },
```

---

## 3. Add a new product

1. Put the photo in `public/images/products/`, for example `sunrise-over-padma.jpg` (see `IMAGE_GUIDE.md`).
2. Open `src/data/products.js`.
3. Copy this block and paste it **just before the final `];`** at the bottom of the file:

```javascript
  {
    id: 9,
    name: "Sunrise Over Padma",
    price: 2800,
    category: "Nature & Landscape",
    description: "Morning light over the river.",
    images: ["/images/products/sunrise-over-padma.jpg"],
    sizes: ["16x20", "20x24"],
    inStock: true,
    featured: false,
    isNew: true,
  },
```

4. Change the values:
   - `id`: the next unused number. If the last product is `id: 8`, use `9`. **Never reuse or change an id**, because carts remember products by it. Higher ids are treated as newer: they appear first in the shop and in New Arrivals.
   - `category`: must be written exactly as in `categories.js`.
5. Save. The product now appears in the shop, its collection, the search and the filters. Its page address is made automatically from the name: `#/product/sunrise-over-padma-9`.

**Fields you can leave out:** `oldPrice` (no discount), `sizes` (no size menu), `details` (no extra list). `featured` and `isNew` count as `false` and `inStock` counts as `true` when left out.

**Optional extra facts** shown as a list on the product page:

```javascript
    details: ["Material: Canvas"],
```

**Remove a product:** delete its whole block, from its `{` to its `},`.

---

## 4. Change a product price

Find the product in `src/data/products.js` and change the number:

```javascript
    name: "Quiet Shapes",
    price: 950,
```

No `৳`, no commas, no quotes: `price: 1500`, not `price: "৳1,500"`.

**Show a discount** by adding `oldPrice` (higher than `price`). The site shows the old price crossed out and calculates "% off" for you:

```javascript
    name: "Golden Horizon",
    price: 1200,
    oldPrice: 1500,
```

This shows **৳1,200 ~~৳1,500~~ 20% off**. To end the discount, delete the `oldPrice` line.

---

## 5. Change product images

1. Put the new photo in `public/images/products/`.
2. Change the path in the product's `images` list:

```javascript
    images: ["/images/products/golden-horizon.jpg"],
```

Paths always start with `/images/` (not `public/images/`, not `C:\...`). Capital letters must match the file name exactly: `Golden.jpg` and `golden.jpg` are different files on GitHub Pages.

**Shortcut:** upload a new photo with **exactly the same file name** as the old one. Nothing in `products.js` needs to change.

---

## 6. Add multiple images to one product

List several paths. The **first** one is the main picture on cards and the product page; the others appear as small thumbnails customers can click, and every picture can be enlarged:

```javascript
    images: [
      "/images/products/demo-artwork-1.svg",
      "/images/products/demo-artwork-6.svg",
    ],
```

That is the real "Golden Horizon" sample. For your photos, for example:

```javascript
    images: [
      "/images/products/golden-horizon.jpg",
      "/images/products/golden-horizon-room.jpg",
      "/images/products/golden-horizon-detail.jpg",
    ],
```

Put a comma after each path, and keep the square brackets `[ ]` around the list.

---

## 7. Mark a product as sold out

```javascript
    inStock: false,
```

The product stays visible with a **Sold out** label, but customers cannot add it to the cart. If it is already in someone's cart, they are asked to remove it before checkout. Change it back to `true` when it is available again.

---

## 8. Show a product on the homepage

```javascript
    featured: true,
```

Featured products appear in the "Featured Artwork" section (up to 8). Set `featured: false` to take it off the homepage.

The **New** label works the same way:

```javascript
    isNew: true,
```

New products get a "New" label and appear in "New Arrivals" (the 4 newest, by id). The section hides itself when nothing is marked new.

---

## 9. Add a new category

Open `src/data/categories.js` and add a line:

```javascript
export const categories = [
  "Abstract Art",
  "Minimalist Art",
  "Floral & Botanical",
  "Islamic Calligraphy",
  "Nature & Landscape",
  "Custom Canvas Art",
  "Bangladeshi Landscapes",
];
```

Then use the same name in a product:

```javascript
    category: "Bangladeshi Landscapes",
```

That's all. The category appears automatically in the Shop filter, on the Collections page and, once it has a product, on the homepage. Its picture is taken from the first product in that category.

**Renaming a category:** change the name here **and** in every product that uses it. `npm run check` lists any product whose category no longer matches.

**Price filter.** The same file holds the price ranges for the Shop page filter:

```javascript
export const priceRanges = [
  { label: "Under ৳1,500", max: 1499 },
  { label: "৳1,500 to ৳3,000", min: 1500, max: 3000 },
  { label: "Over ৳3,000", min: 3001 },
];
```

---

## 10. Edit policies

Open `src/data/policies.js`. Each policy has a `title` and `content`. Write between the backticks `` ` ``. Simple formatting is supported:

- an empty line starts a new paragraph
- a line starting with `## ` becomes a small heading
- lines starting with `- ` become a bullet list

Real example from the file:

```javascript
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
```

- `${business.deliveryCharge}` inserts the value from `business.js`, so the policy always matches the real charge. Leave these as they are.
- **Text in `[square brackets]` is a gap for you to fill in** with your real rules (no delivery areas, time limits or refund rules were invented for you). Replace each gap, including the brackets, for example:
  `[Add the areas you deliver to.]` → `Inside Dhaka city and Savar.`
- `npm run check` lists every gap still left, and `npm run dev` highlights them in yellow.

The Privacy Policy describes what the website actually does (no accounts, cart saved in the browser, order sent through WhatsApp by the customer). Check it still matches if you add anything new, such as analytics.

---

## 11. Change social media links

In `src/data/business.js`:

```javascript
  facebook: "https://facebook.com/nouran.art",
  instagram: "https://instagram.com/nouran.art",
```

Use the full address starting with `https://`. Links appear in the footer and on the Contact page. Use `""` to hide one.

**Menu and footer links** are in `src/data/navigation.js`:

```javascript
export const mainMenu = [
  { label: "Home", path: "/" },
  { label: "Shop", path: "/shop" },
  { label: "Collections", path: "/collections" },
  { label: "About Us", path: "/about" },
  { label: "Contact", path: "/contact" },
];
```

Change a `label` to rename a menu item; the page heading follows (rename "Shop" to "Gallery" and the shop page is titled "Gallery"). You can link straight to a category with `{ label: "Calligraphy", path: "/shop?category=Islamic Calligraphy" }`, or to another site with a full `https://` address (it opens in a new tab). The list of available pages is at the top of the file.

---

## 12. Preview your changes on your computer

**One-time setup**

1. Install **Node.js** (the "LTS" version) from https://nodejs.org.
2. Open a terminal in the project folder (in VS Code: *Terminal → New Terminal*).
3. Run:

```bash
npm install
```

**Every time**

```bash
npm run dev
```

Open the address it prints (normally **http://localhost:5173**). Leave it running while you edit: **every time you save a data file, the page reloads by itself.** Press `Ctrl + C` in the terminal to stop.

While `npm run dev` runs you also see:

- a **yellow box** in the bottom-left corner listing mistakes and reminders in your data files (never shown on the live site);
- policy gaps highlighted in yellow;
- "Owner note" boxes on checkout and contact while the WhatsApp number is not set.

**See the final version exactly as GitHub Pages will show it:**

```bash
npm run build
npm run preview
```

Then open **http://localhost:4173/nouran/**.

### Checking your changes

```bash
npm run check
```

- **✖ ERROR**: something is broken. The product is hidden and the website will not publish until you fix it (for example, two products with the same `id`, or a missing comma). The message names the file and line.
- **• NOTE**: a reminder. The website still works, for example "whatsapp is not a real number yet" or "image not found".

Typical messages and what they mean:

| Message says                                       | Fix                                                        |
| -------------------------------------------------- | ---------------------------------------------------------- |
| `products.js, line 78: Expected "}" but found …`   | A comma is missing at the end of line 77 or 78.            |
| `id 3 is already used by "Garden Light"`           | Give the new product the next unused number.               |
| `category "Abstract art" … did you mean "Abstract Art"?` | Fix the spelling or capital letters.                 |
| `image "…" was not found`                          | The file is missing or the name is different.              |
| `does not match the real file name "Blue-Lake.jpg"`| Capital letters differ; make them identical.               |
| `unknown field "instock" (did you mean "inStock"?)`| Fix the field name; capital letters matter here too.      |

---

## 13. Publish changes through GitHub

Every time you push to the `main` branch, GitHub automatically checks the data, builds the site and publishes it to **https://rhmugdho5.github.io/nouran/** in about one to two minutes. Follow progress in the **Actions** tab of your repository: a green tick means it is live, and a red cross means `npm run check` found an error (click it to read the message).

### Option A: from your computer (recommended)

```bash
npm run check
git add .
git commit -m "Add Sunrise Over Padma"
git push
```

### Option B: directly on github.com (no software needed)

Good for quick changes from any device:

1. Open your repository on GitHub and go to `src/data/products.js` (or any data file).
2. Click the **pencil** icon (Edit), make the change, and click **Commit changes**.
3. To add a photo: open `public/images/products/`, click **Add file → Upload files**, drag the photo in, and click **Commit changes**.

The site rebuilds automatically either way.

### First-time publishing (only once)

1. Create a repository named **`nouran`** on your GitHub account `rhmugdho5`. If it already holds the old version of the site, use the same repository: delete the old files (keep the hidden `.git` folder if you work locally) and copy this project in.
2. Push this project to the `main` branch:

```bash
git init
git add .
git commit -m "Nouran website"
git branch -M main
git remote add origin https://github.com/rhmugdho5/nouran.git
git push -u origin main
```

(If the repository already exists on your computer, skip `git init` and `git remote add`.)

3. On GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. Open the **Actions** tab and wait for "Deploy to GitHub Pages" to turn green. If the first run failed because Pages was not switched on yet, click it and choose **Re-run all jobs**.
5. Visit **https://rhmugdho5.github.io/nouran/**.

After you run `npm install` for the first time, a `package-lock.json` file appears. Commit it too; it keeps the same versions on your computer and on GitHub.
