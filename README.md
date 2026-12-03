# NOURAN (نوران) · Everything Illuminated

Canvas art shop for Bangladesh. Customers browse, add paintings to a cart and send their order on WhatsApp. Hosted free on GitHub Pages at **https://rhmugdho5.github.io/nouran/**.

**To update the shop you only edit files in `src/data/`.** Start with [`CONTENT_GUIDE.md`](CONTENT_GUIDE.md) for text and products and [`IMAGE_GUIDE.md`](IMAGE_GUIDE.md) for pictures.

## Files you edit

| File                       | What is in it                                                                 |
| -------------------------- | ----------------------------------------------------------------------------- |
| `src/data/business.js`     | Name, tagline, logo, WhatsApp, phone, email, social links, delivery charge, website address |
| `src/data/homepage.js`     | Homepage banner, section headings, About Us text, "why choose us", reviews    |
| `src/data/products.js`     | Every product: name, price, discount, category, description, photos, sizes, stock |
| `src/data/categories.js`   | Category list and Shop price-filter ranges                                    |
| `src/data/policies.js`     | Privacy, Terms, Delivery and Return policies                                  |
| `src/data/navigation.js`   | Header menu and footer links                                                  |
| `public/images/…`          | Pictures (logo, banner, about, products); `public/favicon.png`               |

Nothing else needs to change for normal updates.

## Quick start

You need [Node.js](https://nodejs.org) (LTS version). In the project folder:

```bash
npm install      # once
npm run dev      # preview at http://localhost:5173, reloads when you save
```

| Command           | What it does                                                                 |
| ----------------- | ---------------------------------------------------------------------------- |
| `npm run dev`     | Local preview that reloads on save, with a yellow box listing data mistakes   |
| `npm run check`   | Checks the data files and that every image file exists                       |
| `npm run build`   | Runs the check, then builds the final website into `dist/`                   |
| `npm run preview` | Shows the built site exactly as GitHub Pages will, at http://localhost:4173/nouran/ |

## Publishing

Push to the `main` branch. The GitHub Action in `.github/workflows/deploy.yml` installs, runs the data check, builds and publishes. It takes one to two minutes; watch the **Actions** tab. If the data check finds an error, the old site stays online and the Action shows the message.

One-time setup: **Settings → Pages → Build and deployment → Source: GitHub Actions**. Step-by-step instructions (including editing straight on github.com) are in [`CONTENT_GUIDE.md` §13](CONTENT_GUIDE.md#13-publish-changes-through-github).

## Project structure

```text
nouran/
├── public/                  files copied to the website as they are
│   ├── images/
│   │   ├── brand/           logo
│   │   ├── banners/         homepage banner, link-preview picture
│   │   ├── products/        product photos
│   │   └── about/           About picture
│   └── favicon.png
├── src/
│   ├── data/                ← EVERYTHING YOU EDIT
│   │   ├── business.js
│   │   ├── homepage.js
│   │   ├── products.js
│   │   ├── categories.js
│   │   ├── policies.js
│   │   └── navigation.js
│   ├── components/          reusable pieces (header, footer, product card, …)
│   ├── pages/               one file per page (HomePage.jsx, ShopPage.jsx, …)
│   ├── styles/global.css    all styles; brand colours are at the top
│   ├── utils/               cart, WhatsApp message, router, data checks
│   ├── App.jsx              picks the page for the current address
│   └── main.jsx             starts the app
├── scripts/                 build, dev server, preview, data check (no need to edit)
├── index.html               page template; filled from business.js at build time
├── .github/workflows/deploy.yml
├── CONTENT_GUIDE.md
├── IMAGE_GUIDE.md
└── package.json
```

## How it works (for the curious)

- **React 19**, bundled with **esbuild**. esbuild is the only build tool, which keeps the setup small: `scripts/build.mjs` is one short file.
- **Page addresses use `#`**, e.g. `…/nouran/#/product/golden-horizon-1`. The part after `#` never reaches GitHub's server, so every page works after a refresh and when shared, with no server configuration. If someone types an address without the `#` (e.g. `/nouran/shop`), `404.html` forwards them to the right page.
- **Images** are written as `/images/...` in the data files and turned into relative paths, so they work locally, under `/nouran/` on GitHub Pages, and on a custom domain later.
- **Product addresses** are made from the name plus the id (`golden-horizon-1`). The page is found by the id, so renaming a product never breaks old links; the address updates itself.
- **Data checks** (`src/utils/validate.js`) run in three places: `npm run check`, before every build (errors stop a broken site from being published), and in the browser during `npm run dev`. Products with serious mistakes are skipped rather than crashing the site; missing optional fields get safe defaults; a missing picture is replaced by the logo.
- **Ordering**: the cart is stored in the visitor's browser. Checkout validates name, phone and address, shows the exact WhatsApp message for review, and opens WhatsApp. Nothing is sent automatically, and the site always says the order is confirmed only when Nouran replies. Ordering buttons stay off until a real WhatsApp number is set.
- **SEO**: page titles and descriptions per page, Product structured data on product pages, Store structured data, Open Graph link previews, canonical URL, `robots.txt` and `sitemap.xml` (generated from `websiteUrl`).
- **Accessibility**: skip link, keyboard-friendly menus and pop-ups (Escape closes, focus stays inside), labelled form fields with clear errors, colour contrast checked (small terracotta text uses a deeper shade, `--terracotta-deep`), reduced-motion support.

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `npm` is not recognised | Install Node.js LTS, then open a new terminal. |
| Ordering buttons are greyed out | Set your real number in `business.js` → `whatsapp`. |
| A product is missing | Run `npm run check`; it explains why (e.g. duplicate `id`). |
| A picture shows the logo instead | The path or capital letters don't match the file; `npm run check` names it. |
| The GitHub Action is red | Click it and read the "Check data files and build the website" step; fix the listed error and push again. |
| The live site shows old content | Wait for the Action to finish, then refresh (GitHub Pages can cache for up to 10 minutes). |
| Port 5173 is busy | `npm run dev` automatically uses the next free port; use the address it prints. |
