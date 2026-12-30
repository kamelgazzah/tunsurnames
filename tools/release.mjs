// A new version of the site: node tools/release.mjs <version>  (e.g. 1.2.0) — writes version.json with today's date, then
// writes the pages again (tools/build.mjs). Then add the version to CHANGELOG.md and commit.
import { writeFileSync } from "node:fs";
const v = process.argv[2];
if (!/^\d+\.\d+\.\d+$/.test(v || "")) { console.error("Usage : node tools/release.mjs <majeure.mineure.correctif>"); process.exit(1); }
const date = new Date().toISOString().slice(0, 10);
writeFileSync(new URL("../version.json", import.meta.url), JSON.stringify({ version: v, date }) + "\n");
console.log(`version.json : ${v} (${date})`);
await import("./build.mjs");
