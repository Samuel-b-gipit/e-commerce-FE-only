#!/usr/bin/env node
/**
 * download-images.js
 *
 * Run once from the project root:
 *   node download-images.js
 *
 * What it does:
 *   1. Downloads all 20 Unsplash images into /public/images/
 *   2. Updates src/data/products.js to use local paths
 *   3. Updates src/pages/HomePage.jsx to use local paths
 *
 * Requirements: Node 18+ (uses built-in fetch)
 */

import fs from "fs";
import path from "path";
import https from "https";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const IMG_DIR = path.join(__dirname, "public", "images");

if (!fs.existsSync(IMG_DIR)) fs.mkdirSync(IMG_DIR, { recursive: true });

// ─── Image manifest ───────────────────────────────────────────────────────────
// Each entry: [localFilename, unsplashPhotoId, widthHint]
// widthHint selects the best quality for the role (hero=1600, gallery=900, thumb=600)
const IMAGES = [
  // ── Hero / editorial / category backgrounds ──────────────────────────────
  ["hero-collection.jpg", "photo-1441986300917-64674bd600d8", 1600],
  ["editorial-spring.jpg", "photo-1441984904996-e0b6ba687e04", 900],
  ["hero-fragrance.jpg", "photo-1596755389378-c31d21fd1273", 1600],
  ["hero-watches.jpg", "photo-1523275335684-37898b6baf30", 1600],

  // ── Product 1: Oud Noir Parfum ────────────────────────────────────────────
  ["fragrance-oud-thumb.jpg", "photo-1587017539504-67cfbddac569", 600],
  ["fragrance-oud-1.jpg", "photo-1587017539504-67cfbddac569", 900],
  ["fragrance-oud-2.jpg", "photo-1571781926291-c477ebfd024b", 900],
  ["fragrance-oud-3.jpg", "photo-1587017539504-67cfbddac569", 900],

  // ── Product 2: Silk Cashmere Wrap ─────────────────────────────────────────
  ["cashmere-wrap-thumb.jpg", "photo-1558618666-fcd25c85cd64", 600],
  ["cashmere-wrap-1.jpg", "photo-1558618666-fcd25c85cd64", 900],
  ["cashmere-wrap-2.jpg", "photo-1607082348824-0a96f2a4b9da", 900],
  ["cashmere-wrap-3.jpg", "photo-1612817288484-6f916006741a", 900],

  // ── Product 3: Tourbillon Watch ───────────────────────────────────────────
  ["watch-tourbillon-thumb.jpg", "photo-1523275335684-37898b6baf30", 600],
  ["watch-tourbillon-1.jpg", "photo-1523275335684-37898b6baf30", 900],
  ["watch-tourbillon-2.jpg", "photo-1594534475808-b18fc33b045e", 900],
  ["watch-tourbillon-3.jpg", "photo-1594534475808-b18fc33b045e", 900],

  // ── Product 4: Leather Folio ──────────────────────────────────────────────
  ["leather-folio-thumb.jpg", "photo-1548036328-c9fa89d128fa", 600],
  ["leather-folio-1.jpg", "photo-1548036328-c9fa89d128fa", 900],
  ["leather-folio-2.jpg", "photo-1583394838336-acd977736f90", 900],
  ["leather-folio-3.jpg", "photo-1512909006721-3d6018887383", 900],

  // ── Product 5: Marble & Brass Tray ────────────────────────────────────────
  ["marble-tray-thumb.jpg", "photo-1581539250439-c96689b516dd", 600],
  ["marble-tray-1.jpg", "photo-1581539250439-c96689b516dd", 900],
  ["marble-tray-2.jpg", "photo-1556909172-54557c7e4fb7", 900],
  ["marble-tray-3.jpg", "photo-1600585154340-be6161a56a0c", 900],

  // ── Product 6: Bergamot Body Oil ──────────────────────────────────────────
  ["body-oil-thumb.jpg", "photo-1612817288484-6f916006741a", 600],
  ["body-oil-1.jpg", "photo-1612817288484-6f916006741a", 900],
  ["body-oil-2.jpg", "photo-1571781926291-c477ebfd024b", 900],
  ["body-oil-3.jpg", "photo-1608248543803-ba4f8c70ae0b", 900],
];

// ─── Path replacement map ─────────────────────────────────────────────────────
// Maps every Unsplash URL pattern → local /images/ path
const PATH_MAP = [
  // Heroes / editorial
  [
    "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&q=80",
    "/images/hero-collection.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=900&q=85",
    "/images/editorial-spring.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=1600&q=80",
    "/images/hero-fragrance.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1600&q=80",
    "/images/hero-watches.jpg",
  ],

  // Product 1 — Oud Noir Parfum
  [
    "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80",
    "/images/fragrance-oud-thumb.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1541643600914-78b084683702?w=700&q=80",
    "/images/fragrance-oud-thumb.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1541643600914-78b084683702?w=900&q=85",
    "/images/fragrance-oud-1.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1592945403407-9caf930b4f01?w=900&q=85",
    "/images/fragrance-oud-2.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=900&q=85",
    "/images/fragrance-oud-3.jpg",
  ],

  // Product 2 — Silk Cashmere Wrap
  [
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    "/images/cashmere-wrap-thumb.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900&q=85",
    "/images/cashmere-wrap-1.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=900&q=85",
    "/images/cashmere-wrap-2.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=600&q=80",
    "/images/cashmere-wrap-3.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1612817288484-6f916006741a?w=900&q=85",
    "/images/body-oil-1.jpg",
  ],

  // Product 3 — Tourbillon Watch
  [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80",
    "/images/watch-tourbillon-thumb.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=700&q=80",
    "/images/watch-tourbillon-1.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=900&q=85",
    "/images/watch-tourbillon-1.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1548171915-ded39543d290?w=900&q=85",
    "/images/watch-tourbillon-2.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1594534475808-b18fc33b045e?w=900&q=85",
    "/images/watch-tourbillon-3.jpg",
  ],

  // Product 4 — Leather Folio
  [
    "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
    "/images/leather-folio-thumb.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700&q=80",
    "/images/leather-folio-1.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=900&q=85",
    "/images/leather-folio-1.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=900&q=85",
    "/images/leather-folio-2.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1512909006721-3d6018887383?w=900&q=85",
    "/images/leather-folio-3.jpg",
  ],

  // Product 5 — Marble & Brass Tray
  [
    "https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=600&q=80",
    "/images/marble-tray-thumb.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1581539250439-c96689b516dd?w=900&q=85",
    "/images/marble-tray-1.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1556909172-54557c7e4fb7?w=900&q=85",
    "/images/marble-tray-2.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=85",
    "/images/marble-tray-3.jpg",
  ],

  // Product 6 — Bergamot Body Oil
  [
    "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=900&q=85",
    "/images/body-oil-2.jpg",
  ],
  [
    "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900&q=85",
    "/images/body-oil-3.jpg",
  ],
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(dest)) {
      console.log(`  ⏭  skipped (exists): ${path.basename(dest)}`);
      return resolve();
    }
    const file = fs.createWriteStream(dest);
    https
      .get(url, (res) => {
        if (res.statusCode === 301 || res.statusCode === 302) {
          file.close();
          fs.unlinkSync(dest);
          return downloadFile(res.headers.location, dest)
            .then(resolve)
            .catch(reject);
        }
        if (res.statusCode !== 200) {
          file.close();
          fs.unlinkSync(dest);
          return reject(new Error(`HTTP ${res.statusCode} for ${url}`));
        }
        res.pipe(file);
        file.on("finish", () => {
          file.close();
          resolve();
        });
        file.on("error", (e) => {
          fs.unlinkSync(dest);
          reject(e);
        });
      })
      .on("error", (e) => {
        try {
          fs.unlinkSync(dest);
        } catch {}
        reject(e);
      });
  });
}

function updateFilePaths(filePath) {
  let src = fs.readFileSync(filePath, "utf8");
  let changed = 0;
  for (const [remote, local] of PATH_MAP) {
    if (src.includes(remote)) {
      src = src.split(remote).join(local);
      changed++;
    }
  }
  if (changed > 0) {
    fs.writeFileSync(filePath, src);
    console.log(
      `  ✓ updated ${path.relative(process.cwd(), filePath)} (${changed} replacements)`,
    );
  }
}

// ─── Main ─────────────────────────────────────────────────────────────────────
async function main() {
  console.log("\n📥 Downloading images to /public/images/ ...\n");

  let ok = 0,
    skip = 0,
    fail = 0;
  for (const [filename, photoId, width] of IMAGES) {
    const url = `https://images.unsplash.com/${photoId}?w=${width}&q=85`;
    const dest = path.join(IMG_DIR, filename);
    try {
      const existed = fs.existsSync(dest);
      await downloadFile(url, dest);
      if (existed) skip++;
      else {
        console.log(`  ✓ ${filename}`);
        ok++;
      }
    } catch (e) {
      console.error(`  ✗ FAILED ${filename}: ${e.message}`);
      fail++;
    }
  }

  console.log(`\n✅ Done: ${ok} downloaded, ${skip} skipped, ${fail} failed\n`);

  if (fail > 0) {
    console.warn(
      "⚠️  Some images failed. Check your internet connection and re-run.\n",
    );
    process.exit(1);
  }

  console.log("🔗 Updating image paths in source files ...\n");
  updateFilePaths(path.join(__dirname, "src", "data", "products.js"));
  updateFilePaths(path.join(__dirname, "src", "pages", "HomePage.jsx"));

  console.log("\n🎉 All done! Your repo is now fully self-contained.");
  console.log("   Run: npm run dev\n");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
