// Checks the data files and makes sure every image file exists.
//   npm run check
// It also runs automatically before every build and while `npm run dev` runs.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { transform } from "esbuild";
import { cleanImagePath } from "../src/utils/helpers.js";
import { collectImagePaths, validateData } from "../src/utils/validate.js";

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

// Loads the data files fresh every time (so changes are picked up while `npm run dev` runs).
export async function loadData() {
  const stamp = `?t=${Date.now()}`;
  const load = (file) => import(pathToFileURL(path.join(root, "src", "data", file)).href + stamp);
  const [business, homepage, products, categories, policies, navigation] = await Promise.all([
    load("business.js"),
    load("homepage.js"),
    load("products.js"),
    load("categories.js"),
    load("policies.js"),
    load("navigation.js"),
  ]);
  return {
    business: business.business,
    homepage: homepage.homepage,
    products: products.products,
    categories: categories.categories,
    priceRanges: categories.priceRanges,
    policies: policies.policies,
    mainMenu: navigation.mainMenu,
    footerMenus: navigation.footerMenus,
  };
}

// "found", "missing", or the real file name when only the capital letters differ.
function findFile(relativePath) {
  let folder = path.join(root, "public");
  const parts = relativePath.split("/").filter(Boolean).map((part) => {
    try {
      return decodeURIComponent(part);
    } catch {
      return part;
    }
  });
  for (const part of parts) {
    let names;
    try {
      names = fs.readdirSync(folder);
    } catch {
      return { status: "missing" };
    }
    if (names.includes(part)) {
      folder = path.join(folder, part);
      continue;
    }
    const other = names.find((name) => name.toLowerCase() === part.toLowerCase());
    return other ? { status: "wrong-case", actual: other } : { status: "missing" };
  }
  return fs.statSync(folder).isFile() ? { status: "found" } : { status: "missing" };
}

// Finds the file and line of a typing mistake (missing comma, quote or bracket).
async function describeTypingMistake(error) {
  const folder = path.join(root, "src", "data");
  for (const file of fs.readdirSync(folder).filter((name) => name.endsWith(".js"))) {
    try {
      await transform(fs.readFileSync(path.join(folder, file), "utf8"), { loader: "js" });
    } catch (problem) {
      const first = problem.errors?.[0];
      if (first?.location) {
        const { line, lineText } = first.location;
        return `${file}, line ${line}: ${first.text}\n        ${lineText.trim()}\n    Look for a missing comma, quote " or bracket on this line or the line above it.`;
      }
    }
  }
  return `A data file could not be read: ${error.message}`;
}

export async function runCheck() {
  let data;
  try {
    data = await loadData();
  } catch (error) {
    return { errors: [await describeTypingMistake(error)], warnings: [], loadFailed: true };
  }

  const report = { ...validateData(data), data };
  const seen = new Set();
  for (const { path: imagePath, where } of collectImagePaths(data)) {
    const relative = cleanImagePath(imagePath);
    if (seen.has(where + relative)) continue;
    seen.add(where + relative);
    const result = findFile(relative);
    if (result.status === "missing") {
      report.warnings.push(`${where}: image "${imagePath}" was not found at public/${relative}`);
    } else if (result.status === "wrong-case") {
      report.warnings.push(
        `${where}: image "${imagePath}" does not match the real file name "${result.actual}". Capital letters must match exactly, or the picture breaks on GitHub Pages.`,
      );
    }
  }
  return report;
}

export function printReport(report, { short = false } = {}) {
  const { errors, warnings } = report;
  if (!errors.length && !warnings.length) {
    console.log("✔ Data check: everything looks good.");
    return;
  }
  for (const text of errors) console.log(`✖ ERROR  ${text}`);
  if (short && warnings.length) {
    console.log(`• ${warnings.length} note(s). See the yellow panel in the browser, or run: npm run check`);
  } else {
    for (const text of warnings) console.log(`• NOTE   ${text}`);
  }
  console.log(`\nData check: ${errors.length} error(s), ${warnings.length} note(s).`);
}

// When run directly with `npm run check`
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const report = await runCheck();
  printReport(report);
  if (report.errors.length) {
    console.log("\nFix the errors above. Notes are reminders; the website still works with them.");
    process.exitCode = 1;
  }
}
