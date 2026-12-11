// Lists the photos present in public/images/ so <SitePhoto> knows, at build
// time, which slots have a real file and which show a placeholder.
// Runs automatically before `npm run dev` and `npm run build`.
import { readdirSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join, relative, extname } from "node:path";

const root = join(import.meta.dirname, "..");
const imagesDir = join(root, "public", "images");
const out = join(root, "src", "content", "image-manifest.json");
const allowed = new Set([".jpg", ".jpeg", ".webp", ".png", ".avif"]);

/** Map of "folder/name" (no extension) to the real public path. */
const files = {};

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) walk(full);
    else if (allowed.has(extname(entry).toLowerCase())) {
      const rel = relative(imagesDir, full).split("\\").join("/");
      const key = rel.slice(0, rel.length - extname(rel).length);
      files[key] = `/images/${rel}`;
    }
  }
}

if (existsSync(imagesDir)) walk(imagesDir);

writeFileSync(out, JSON.stringify(files, null, 2) + "\n");
console.log(`image manifest: ${Object.keys(files).length} photo(s) found in public/images`);
