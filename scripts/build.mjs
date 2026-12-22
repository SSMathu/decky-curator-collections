#!/usr/bin/env node
/**
 * Assembles dist/index.js from the modular source files in src/.
 *
 * Usage:
 *   node scripts/build.mjs          # writes dist/index.js
 *   node scripts/build.mjs --check  # verifies dist/index.js is up to date
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST_FILE = path.join(ROOT, "dist", "index.js");

const MODULE_ORDER = [
  "src/runtime/dflBindings.js",
  "src/constants/regions.js",
  "src/constants/storeFilters.js",
  "src/steam/account.js",
  "src/i18n/translations.js",
  "src/steam/collections.js",
  "src/steam/syncBatch.js",
  "src/state/uiDraft.js",
  "src/components/Content.js",
  "src/index.js"
];

const HEADER = "(function (DFL, React) {\n  \"use strict\";\n";
const FOOTER = "})(window.DFL, window.SP_REACT);\n";

function assemble() {
  const parts = MODULE_ORDER.map((rel) => readFileSync(path.join(ROOT, rel), "utf8"));
  return HEADER + parts.join("") + FOOTER;
}

const output = assemble();
if (process.argv.includes("--check")) {
  const current = readFileSync(DIST_FILE, "utf8");
  if (current !== output) {
    console.error("ERROR: dist/index.js is out of sync with src/. Run `npm run build`.");
    process.exit(1);
  }
  console.log("OK: dist/index.js matches src/ modules.");
} else {
  mkdirSync(path.dirname(DIST_FILE), { recursive: true });
  writeFileSync(DIST_FILE, output, "utf8");
  console.log(`Built dist/index.js (${Buffer.byteLength(output, "utf8")} bytes).`);
}
