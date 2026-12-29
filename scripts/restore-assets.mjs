#!/usr/bin/env node
// Restore binary assets from assets-encoded/ (base64 backup) to their
// original paths and verify SHA-256 for every file. No dependencies.
// Usage: node scripts/restore-assets.mjs
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const manifest = JSON.parse(
  readFileSync(join(root, "assets-encoded", "manifest.json"), "utf8"));

let ok = 0;
const failed = [];
for (const entry of manifest.files) {
  const encoded = entry.encoded_parts
    .map((part) => readFileSync(join(root, part), "utf8").trim())
    .join("");
  const data = Buffer.from(encoded, "base64");
  const digest = createHash("sha256").update(data).digest("hex");
  if (data.length !== entry.size || digest !== entry.sha256) {
    failed.push(entry.path);
    continue;
  }
  const dest = join(root, entry.path);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, data);
  ok += 1;
}
console.log(`Restored ${ok}/${manifest.files.length} binary assets (SHA-256 verified).`);
if (failed.length) {
  console.error("FAILED:", failed.join(", "));
  process.exit(1);
}
