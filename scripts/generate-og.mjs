import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outPath = join(root, "public", "og.png");

const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#102226"/>
  <rect x="0" y="0" width="18" height="630" fill="#7ec8b8"/>
  <rect x="72" y="78" width="86" height="86" rx="16" fill="#16343c" stroke="#7ec8b8" stroke-width="3"/>
  <rect x="92" y="100" width="46" height="42" rx="4" fill="none" stroke="#d7ece8" stroke-width="3"/>
  <path d="M92 114h46" stroke="#d7ece8" stroke-width="3"/>
  <path d="M102 128h26M102 138h18" stroke="#7ec8b8" stroke-width="3" stroke-linecap="round"/>
  <text x="180" y="132" fill="#d7ece8" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="28" font-weight="700">Independent weekly roundup</text>
  <text x="72" y="280" fill="#f3f6f5" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="78" font-weight="700">This Week in Blood</text>
  <text x="72" y="360" fill="#b7c6c3" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="32">Community notes on the Blood programming language</text>
  <text x="72" y="530" fill="#7ec8b8" font-family="Liberation Sans, DejaVu Sans, sans-serif" font-size="26">blood.njolstad.no  ·  Not affiliated with Anomaly</text>
</svg>`;

await mkdir(dirname(outPath), { recursive: true });
const png = await sharp(Buffer.from(svg)).png().toBuffer();
await writeFile(outPath, png);
console.log(`Wrote ${outPath}`);
