# NOURAN Image Guide

All pictures live in `public/images/`. The website never hard-codes a picture inside its code: every image path is written in a data file, so replacing a picture is always either **"upload a file with the same name"** or **"upload a file and change one path"**.

## Where each picture goes

| Picture                        | Folder / file                               | Path written in                      | Best size (pixels)      | Format |
| ------------------------------ | ------------------------------------------- | ------------------------------------ | ----------------------- | ------ |
| Logo                           | `public/images/brand/nouran-logo.png`       | `business.js` → `logo`               | 400 × 400 (square)      | PNG    |
| Browser tab icon (favicon)     | `public/favicon.png`                        | `business.js` → `favicon`            | 192 × 192 (square)      | PNG    |
| Link-preview picture           | `public/images/banners/share-image.jpg`     | `business.js` → `shareImage`         | 1200 × 630 (landscape)  | JPG    |
| Homepage banner (hero)         | `public/images/banners/hero.jpg`            | `homepage.js` → `hero.image`         | 1200 × 1500 (portrait 4:5) | JPG |
| About picture                  | `public/images/about/about.jpg`             | `homepage.js` → `about.image`        | 1400 × 930 (landscape 3:2) | JPG |
| Product photos                 | `public/images/products/…`                  | `products.js` → `images`             | 1200 × 1500 (portrait 4:5) | JPG |

Collection pictures need no files of their own: each collection uses the first picture of the first product in that category.

## How paths work

In the data files, a path starts at the `images` folder, with a `/` in front:

```javascript
images: ["/images/products/golden-horizon.jpg"],
```

- Do **not** write `public/` and do not write `C:\Users\...`. The `public` folder is the top of the website.
- The same path works on your computer (`npm run dev`) and on GitHub Pages (`https://rhmugdho5.github.io/nouran/`); the website adds the `/nouran/` part for you.

## File names

- Use **lowercase letters, numbers and dashes**: `golden-horizon.jpg`, `golden-horizon-2.jpg`
- No spaces, no capital letters, no Bangla or special characters in **file names** (product names can be in any language).
- **Capital letters matter on GitHub Pages.** Windows and macOS treat `Golden.JPG` and `golden.jpg` as the same file, but GitHub Pages does not, so a picture can work on your computer and break online. `npm run check` catches this: *"does not match the real file name"*.
- Watch the extension: `.jpg`, `.jpeg` and `.JPG` are all different names.
- Name extra photos after the main one: `name.jpg`, `name-2.jpg`, `name-room.jpg`.

## Formats and file size

- **JPG** for photos (products, hero, about, share image). **PNG** for the logo and favicon.
- WebP (`.webp`) also works for photos. SVG works too; the current sample paintings are SVG.
- **Do not upload HEIC** (iPhone's default). Export or convert to JPG first.
- Keep each photo **under about 300 KB**. A phone photo is often 3–5 MB, which makes the shop slow on mobile data. Resize to 1200 × 1500 and compress, for example with https://squoosh.app (free, in the browser): choose MozJPEG, quality 75–80.

## Product photos

- Shape: **portrait 4:5** (e.g. 1200 × 1500). Shop cards and the main product picture show a 4:5 frame; other shapes are cropped at the edges (never stretched). Keep the painting centred with a little space around it.
- Thumbnails are cropped to squares; the enlarged view (click the main picture) shows the whole photo uncropped.
- Daylight, straight-on, no strong shadows. A second photo of the canvas on a wall helps customers judge the size.

**Add a product photo**

1. Save it as `public/images/products/sunrise-over-padma.jpg`.
2. In `src/data/products.js`, write the path in the product's `images` list:
   ```javascript
   images: ["/images/products/sunrise-over-padma.jpg"],
   ```
3. Save. During `npm run dev` the page reloads with the photo.

**Several photos for one product:** list them all; the first is the main one.

```javascript
images: [
  "/images/products/sunrise-over-padma.jpg",
  "/images/products/sunrise-over-padma-2.jpg",
],
```

**Replace a photo:** upload the new file with the **same name** (nothing else to change), or upload it with a new name and change the path.

**Remove the sample paintings:** once your real products are in, delete `public/images/products/demo-artwork-1.svg` … `demo-artwork-8.svg`. `npm run check` reminds you while products still use them.

## Replace the logo

Upload your new logo as `public/images/brand/nouran-logo.png` (same name), or use a new name and change `logo` in `business.js`. Square, at least 400 × 400. In the header it is shown small (44 px) inside a circle, so keep the important part in the centre. The logo is also used as the stand-in when a product picture is missing.

## Replace the favicon (browser tab icon)

Upload a square PNG as `public/favicon.png` (192 × 192). It is tiny in the browser tab, so use a simple mark, not the full logo with small text. The current favicon is the bag-and-circle part of the logo, cropped. Browsers cache favicons; if you don't see the change, close and reopen the tab.

## Replace the homepage banner (hero)

Upload a portrait 4:5 photo (1200 × 1500) as `public/images/banners/hero.jpg`, replacing the sample image that says "SAMPLE IMAGE". It is shown in a white, slightly tilted frame next to the headline. A painting in a room works well. To use a different file name, change `hero.image` in `homepage.js`.

## Replace the About picture

Upload as `public/images/about/about.jpg`, or change `about.image` in `homepage.js`. Landscape works best (about 3:2, 1400 × 930). It is shown uncropped on the homepage About section and on the About Us page. It currently uses the Nouran banner artwork.

## Replace the link-preview picture

This is the picture Facebook, WhatsApp and Messenger show when someone shares your website link. Upload a 1200 × 630 JPG as `public/images/banners/share-image.jpg`. Facebook caches previews: after changing it, paste your link into https://developers.facebook.com/tools/debug/ and click "Scrape Again".

## Uploading pictures on github.com

1. Open the folder on GitHub, for example `public/images/products`.
2. **Add file → Upload files**, drag the photos in, then **Commit changes**.
3. Edit `src/data/products.js` (pencil icon) to add the path, and commit.
The site republishes in a minute or two.

## If a picture does not show

- Run `npm run check`. It lists every path that points to a missing file or a file whose capital letters differ.
- A missing product picture is replaced by the logo, so the page never breaks, and during `npm run dev` the yellow box names the missing path.
- Check the path starts with `/images/` and the extension matches the real file.
