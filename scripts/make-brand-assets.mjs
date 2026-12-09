// Regenerates the icons and the social image in src/app from scripts/brand-assets.html.
// Not part of the build. Needs Chrome and playwright-core, installed outside the project:
//   npm i --prefix /tmp/tools playwright-core
//   NODE_PATH=/tmp/tools/node_modules node scripts/make-brand-assets.mjs
import { createRequire } from "node:module";
import { writeFileSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright-core");
const root = fileURLToPath(new URL("..", import.meta.url));
const page_ = pathToFileURL(root + "scripts/brand-assets.html").href;
const browser = await chromium.launch({ executablePath: process.env.CHROME ?? "/usr/bin/google-chrome" });

async function shot(query, selector, width, height) {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  await page.goto(`${page_}?${query}`, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  const buf = await page.locator(selector).screenshot({ omitBackground: true });
  await page.close();
  return buf;
}

// ICO container holding PNG images (supported by all current browsers).
function ico(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(pngs.length, 4);
  let offset = 6 + 16 * pngs.length;
  const dir = pngs.map(({ size, buf }) => {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0); e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt16LE(1, 4); e.writeUInt16LE(32, 6); e.writeUInt32LE(buf.length, 8); e.writeUInt32LE(offset, 12);
    offset += buf.length;
    return e;
  });
  return Buffer.concat([header, ...dir, ...pngs.map((p) => p.buf)]);
}

const favicon = [];
for (const size of [16, 32, 48]) favicon.push({ size, buf: await shot(`kind=icon&size=${size}&rounded=1`, ".icon", 64, 64) });
writeFileSync(root + "src/app/favicon.ico", ico(favicon));
writeFileSync(root + "src/app/icon.png", await shot("kind=icon&size=192&rounded=1", ".icon", 256, 256));
writeFileSync(root + "src/app/apple-icon.png", await shot("kind=icon&size=180", ".icon", 256, 256));
writeFileSync(root + "src/app/opengraph-image.png", await shot("kind=og", ".og", 1200, 630));
await browser.close();
console.log("wrote favicon.ico, icon.png, apple-icon.png, opengraph-image.png");
