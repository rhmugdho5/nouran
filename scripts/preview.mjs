// Shows the finished website from dist/ the same way GitHub Pages will,
// including the /nouran/ folder in the address.
//   npm run build   then   npm run preview

import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { hasValue } from "../src/utils/helpers.js";
import { loadData, root } from "./check.mjs";

const dist = path.join(root, "dist");
const port = Number(process.env.PORT) || 4173;
const types = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
};

if (!fs.existsSync(path.join(dist, "index.html"))) {
  console.log("Run  npm run build  first.");
  process.exit(1);
}

const { business } = await loadData();
// The folder part of websiteUrl in business.js, e.g. "/nouran/"
let base = "/";
try {
  if (hasValue(business.websiteUrl)) base = new URL(business.websiteUrl).pathname.replace(/\/?$/, "/");
} catch {
  base = "/";
}

http
  .createServer((request, response) => {
    const url = new URL(request.url, "http://localhost");
    if (!url.pathname.startsWith(base)) {
      const status = url.pathname + "/" === base ? 301 : 404;
      if (status === 301) {
        response.writeHead(301, { Location: base });
        return response.end();
      }
    }
    let relative = url.pathname.startsWith(base) ? url.pathname.slice(base.length) : "\u0000";
    try {
      relative = decodeURIComponent(relative);
    } catch {
      relative = "\u0000";
    }
    let file = path.join(dist, relative);
    if (!file.startsWith(dist)) file = "";
    if (file && fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, "index.html");
    if (!file || !fs.existsSync(file)) {
      response.writeHead(404, { "Content-Type": types[".html"] });
      return fs.createReadStream(path.join(dist, "404.html")).pipe(response);
    }
    response.writeHead(200, { "Content-Type": types[path.extname(file).toLowerCase()] || "application/octet-stream" });
    fs.createReadStream(file).pipe(response);
  })
  .listen(port, () => {
    console.log(`Preview of the built website: http://localhost:${port}${base}`);
    console.log("Press Ctrl+C to stop.");
  });
