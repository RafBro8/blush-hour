// Link-preview image (texts, Instagram, Facebook, LinkedIn) and the iPhone
// home-screen icon.
//
//   npm run dev          (or any running copy of the site)
//   npm run social       (BASE=http://localhost:3031 npm run social for another port)
//
// Writes opengraph-image.jpg and twitter-image.jpg into both language folders,
// src/app/(en) and src/app/(pl), and src/app/apple-icon.png. Next picks them up
// by file name. The preview images sit inside the language folders because
// their layouts set metadataBase: at the top of src/app the image address
// comes out as localhost, which a social site cannot fetch.
//
// The wordmark is set in the site's own fonts (Fraunces and DM Sans), which an
// image library cannot draw. So the card is laid out inside the running site,
// where those fonts are already loaded, and photographed with the test browser.
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "src/app");
const base = process.env.BASE ?? "http://localhost:3030";
const W = 1200;
const H = 630;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 });
await page.goto(base);
await page.evaluate(() => document.fonts.ready);

await page.evaluate(
  ({ W, H }) => {
    // The header's wordmark, clock "o" included, reused as it is.
    const logo = document.querySelector("header a[href='/'] > span").outerHTML;
    // A layer on top of the page, outside React's tree, so nothing redraws over it.
    const card = document.createElement("div");
    card.id = "social-card";
    card.innerHTML = `
      <div style="position:fixed;left:0;top:0;z-index:2147483647;width:${W}px;height:${H}px;overflow:hidden;background:#fbf6f2;font-family:var(--font-sans)">
        <div style="position:absolute;right:-180px;top:-220px;width:720px;height:720px;border-radius:50%;background:#f2c4c0;opacity:.55;filter:blur(70px)"></div>
        <div style="position:absolute;left:-140px;bottom:-200px;width:460px;height:460px;border-radius:50%;background:#c8a27a;opacity:.18;filter:blur(70px)"></div>
        <div style="position:absolute;left:0;top:0;width:${W}px;height:6px;background:#c8a27a"></div>

        <div style="position:absolute;left:84px;top:92px;font-size:76px;color:#2a1b22">${logo}</div>
        <p style="position:absolute;left:88px;top:212px;margin:0;font-size:19px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#8e2f56">
          Makeup &amp; hair studio &middot; Orland Park
        </p>
        <h1 class="display" style="position:absolute;left:84px;top:262px;margin:0;font-size:70px;font-weight:500;color:#2a1b22">
          Your glow,<br><em style="font-weight:400;color:#8e2f56">right on time.</em>
        </h1>
        <p style="position:absolute;left:88px;bottom:62px;margin:0;font-size:22px;color:#5b4650">
          Wedding mornings, planned to the minute <span style="color:#c8a27a">&middot;</span>
          <span lang="pl" style="color:#8e2f56;font-weight:600">Mówimy po polsku</span>
        </p>

        <div style="position:absolute;right:84px;top:58px;width:372px;height:514px;border-radius:999px 999px 32px 32px;overflow:hidden;box-shadow:0 40px 80px -40px rgb(111 33 65 / .55);outline:1px solid rgb(200 162 122 / .5)">
          <img src="/photos/hero-artist-eyes.webp" style="width:100%;height:100%;object-fit:cover;object-position:60% 30%">
        </div>
      </div>`;
    document.documentElement.append(card);
    document.documentElement.style.overflow = "hidden";
  },
  { W, H },
);
await page.waitForFunction(() => [...document.querySelectorAll("#social-card img")].every((i) => i.complete && i.naturalWidth > 0));
await page.evaluate(() => document.fonts.ready);

const shot = await page.screenshot({ clip: { x: 0, y: 0, width: W, height: H } });
await browser.close();

const jpeg = await sharp(shot).jpeg({ quality: 86, mozjpeg: true }).toBuffer();
for (const group of ["(en)", "(pl)"]) {
  for (const name of ["opengraph-image.jpg", "twitter-image.jpg"]) fs.writeFileSync(path.join(app, group, name), jpeg);
}

// iPhone home-screen icon: the clock mirror on ivory, with room around it,
// because iOS fills transparency with black and rounds the corners itself.
const mirror = await sharp(path.join(app, "icon.svg"), { density: 600 }).resize(132, 143).png().toBuffer();
await sharp({ create: { width: 180, height: 180, channels: 3, background: "#fbf6f2" } })
  .composite([{ input: mirror, left: 24, top: 18 }])
  .png()
  .toFile(path.join(app, "apple-icon.png"));

console.log("written: opengraph-image.jpg, twitter-image.jpg, apple-icon.png");
