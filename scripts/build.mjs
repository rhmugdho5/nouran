// Builds the website into the dist/ folder. You never need to edit this file.
//   npm run build   -> checks the data, then makes the final website in dist/
//   npm run dev     -> local preview at http://localhost:5173 that reloads when you save

import fs from "node:fs";
import path from "node:path";
import * as esbuild from "esbuild";
import { cleanImagePath, hasValue } from "../src/utils/helpers.js";
import { printReport, root, runCheck } from "./check.mjs";

const dev = process.argv.includes("--dev");
const port = Number(process.env.PORT) || 5173;
const dist = path.join(root, "dist");

const escapeHtml = (text) =>
  String(text ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function siteUrl(business) {
  if (!hasValue(business.websiteUrl)) return "";
  try {
    const url = new URL(business.websiteUrl);
    if (!url.pathname.endsWith("/")) url.pathname += "/";
    return url.href;
  } catch {
    return "";
  }
}

// The folder part of the website address, e.g. "/nouran/".
function basePath(business) {
  const url = siteUrl(business);
  return url ? new URL(url).pathname : "/";
}

function absolute(business, imagePath) {
  const url = siteUrl(business);
  const relative = cleanImagePath(imagePath);
  return url ? new URL(relative, url).href : relative;
}

function structuredData(business) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: business.name,
    alternateName: business.arabicName,
    slogan: business.tagline,
    description: business.description,
    url: siteUrl(business) || undefined,
    logo: absolute(business, business.logo),
    image: absolute(business, business.shareImage || business.logo),
    telephone: hasValue(business.phone) ? business.phone : undefined,
    email: hasValue(business.email) ? business.email : undefined,
    address: hasValue(business.location) ? business.location : undefined,
    currenciesAccepted: business.currency,
    sameAs: [business.facebook, business.instagram].filter(hasValue),
  };
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

function copyPublicFolder() {
  fs.cpSync(path.join(root, "public"), dist, { recursive: true });
}

async function writePages(metafile, business) {
  const toDist = (file) => path.relative(dist, path.join(root, file)).split(path.sep).join("/");
  const [jsFile, info] = Object.entries(metafile.outputs).find(([, output]) => output.entryPoint === "src/main.jsx");
  const styles = info.cssBundle ? `<link rel="stylesheet" href="${toDist(info.cssBundle)}" />` : "";
  let scripts = `<script type="module" src="${toDist(jsFile)}"></script>`;
  if (dev) scripts += `\n    <script>new EventSource("/esbuild").addEventListener("change", () => location.reload());</script>`;

  const url = siteUrl(business);
  const title = `${business.name} | ${business.tagline}`;
  const values = {
    TITLE: escapeHtml(title),
    DESCRIPTION: escapeHtml(business.description),
    NAME: escapeHtml(business.name),
    FAVICON: escapeHtml(cleanImagePath(business.favicon)),
    SHARE_IMAGE: escapeHtml(absolute(business, business.shareImage || business.logo)),
    SITE_URL_TAGS: url ? `<link rel="canonical" href="${escapeHtml(url)}" />\n    <meta property="og:url" content="${escapeHtml(url)}" />` : "",
    STYLES: styles,
    STRUCTURED_DATA: structuredData(business),
    SCRIPTS: scripts,
  };
  const template = fs.readFileSync(path.join(root, "index.html"), "utf8");
  const html = template.replace(/\{\{([A-Z_]+)\}\}/g, (match, key) => values[key] ?? match);
  fs.writeFileSync(path.join(dist, "index.html"), html);

  if (dev) return;

  // GitHub Pages shows 404.html for addresses that do not exist, e.g. /nouran/shop
  // typed without the #. It forwards visitors to the right page: /nouran/#/shop
  const base = basePath(business);
  fs.writeFileSync(
    path.join(dist, "404.html"),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>${escapeHtml(business.name)}</title>
<script>
  var base = ${JSON.stringify(base)};
  var p = location.pathname;
  var rest = p.indexOf(base) === 0 ? p.slice(base.length) : p.replace(/^\\//, "");
  location.replace(base + (rest ? "#/" + rest + location.search : ""));
</script></head><body><a href="${escapeHtml(base)}">Go to the homepage</a></body></html>\n`,
  );

  const robots = ["User-agent: *", "Allow: /"];
  if (url) {
    robots.push(`Sitemap: ${url}sitemap.xml`);
    fs.writeFileSync(
      path.join(dist, "sitemap.xml"),
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${escapeHtml(url)}</loc></url>\n</urlset>\n`,
    );
  }
  fs.writeFileSync(path.join(dist, "robots.txt"), robots.join("\n") + "\n");
}

let isFirstBuild = true;
let lastSignature = "";
let firstBuildFinished;
const firstBuild = new Promise((resolve) => (firstBuildFinished = resolve));

const pagesPlugin = {
  name: "nouran-pages",
  setup(build) {
    build.onEnd(async (result) => {
      try {
        // The preview server rebuilds on every page request; skip the work if no file changed.
        if (dev && !result.errors.length) {
          const files = [...Object.keys(result.metafile.inputs), "index.html"];
          const signature = files.map((file) => fs.statSync(path.join(root, file)).mtimeMs).join();
          if (signature === lastSignature) return;
          lastSignature = signature;
        }
        if (result.errors.length) {
          if (dev) console.log("✖ The website could not be rebuilt. Fix the error above and save again.");
          return;
        }
        const report = await runCheck();
        if (report.loadFailed) {
          printReport(report);
          return;
        }
        await writePages(result.metafile, report.data.business);
        if (dev) {
          console.log(`\n[${new Date().toLocaleTimeString()}] Website updated.`);
          printReport(report, { short: !isFirstBuild });
          isFirstBuild = false;
        }
      } finally {
        firstBuildFinished();
      }
    });
  },
};

const options = {
  absWorkingDir: root,
  entryPoints: ["src/main.jsx"],
  bundle: true,
  outdir: "dist/assets",
  entryNames: dev ? "[name]" : "[name]-[hash]",
  format: "esm",
  target: ["es2020"],
  jsx: "automatic",
  minify: !dev,
  sourcemap: dev,
  metafile: true,
  logLevel: "warning",
  define: { "process.env.NODE_ENV": JSON.stringify(dev ? "development" : "production") },
  plugins: [pagesPlugin],
};

fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
copyPublicFolder();

if (dev) {
  const context = await esbuild.context(options);
  // Watch first, so the server only rebuilds when you save a file.
  await context.watch();
  await firstBuild;

  // Use port 5173, or the next free one if another preview is already running.
  let served = null;
  for (let tryPort = port; tryPort < port + 10 && !served; tryPort++) {
    served = await context.serve({ servedir: dist, port: tryPort }).catch(() => null);
  }
  if (!served) {
    console.log(`✖ Ports ${port}-${port + 9} are all busy. Close other previews (Ctrl+C in their terminal) and try again.`);
    process.exit(1);
  }
  console.log(`\n➜  Open http://localhost:${served.port} in your browser. Press Ctrl+C to stop.\n`);

  // Copy new or changed pictures from public/ while the preview runs.
  let timer;
  fs.watch(path.join(root, "public"), { recursive: true }, () => {
    clearTimeout(timer);
    timer = setTimeout(copyPublicFolder, 200);
  });
} else {
  const report = await runCheck();
  printReport(report);
  if (report.errors.length && !report.loadFailed) {
    console.log("\n✖ Build stopped. Fix the errors above (npm run check shows them again).");
    process.exit(1);
  }
  try {
    await esbuild.build(options);
  } catch {
    console.log("\n✖ Build stopped. Fix the error shown above.");
    process.exit(1);
  }
  if (report.loadFailed) process.exit(1);
  console.log("\n✔ Website built in the dist/ folder.");
}
