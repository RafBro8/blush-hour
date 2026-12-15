// Turns the original stock photos into web-sized WebP files plus a manifest.
//
//   npm run photos
//
// Reads photos-src/<name>.jpg (the large originals, kept out of git) and
// writes public/photos/<name>.webp (max 1600px on the long side) and
// src/data/photos.json with each photo's size, a tiny blurred preview and its
// Unsplash source, so pages hold their shape and fade in while loading.
// A real client's own photos go through the same script.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const srcDir = path.join(root, "photos-src");
const outDir = path.join(root, "public/photos");
fs.mkdirSync(outDir, { recursive: true });

// name|unsplash slug, from photos-src/list.txt (name slug photo-id per line)
const sources = Object.fromEntries(
  fs
    .readFileSync(path.join(srcDir, "list.txt"), "utf8")
    .split(/\r?\n/)
    .filter(Boolean)
    .map((line) => line.split(" "))
    .map(([name, slug]) => [name, `https://unsplash.com/photos/${slug}`]),
);

const manifest = {};
for (const file of fs
  .readdirSync(srcDir)
  .filter((f) => f.endsWith(".jpg"))
  .sort()) {
  const name = file.replace(/\.jpg$/, "");
  const img = sharp(path.join(srcDir, file)).rotate();
  const buf = await img.resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true }).toBuffer();
  const out = await sharp(buf)
    .webp({ quality: 78 })
    .toFile(path.join(outDir, `${name}.webp`));
  const blur = await sharp(buf).resize(12).webp({ quality: 40 }).toBuffer();
  manifest[name] = {
    src: `/photos/${name}.webp`,
    width: out.width,
    height: out.height,
    blur: `data:image/webp;base64,${blur.toString("base64")}`,
    source: sources[name] ?? null,
  };
  console.log(`${name}: ${out.width}x${out.height} ${Math.round(out.size / 1024)}KB`);
}
fs.writeFileSync(path.join(root, "src/data/photos.json"), JSON.stringify(manifest, null, 2) + "\n");
