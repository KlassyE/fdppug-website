import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = "assets-source/partners";
const out = "public/assets/partners";
fs.mkdirSync(out, { recursive: true });

const jobs = [
  ["pollicy.png", "pollicy.png", 200],
  ["pdpo.png", "pdpo.png", 200],
  ["uls.png", "uls.png", 200],
  ["mak-law.png", "mak-law.png", 200],
  ["dplan.png", "dplan.png", 200],
];

for (const [file, name, height] of jobs) {
  const info = await sharp(path.join(src, file))
    .trim({ threshold: 12 })
    .resize({ height, fit: "inside", withoutEnlargement: true })
    .png({ compressionLevel: 9, palette: true })
    .toFile(path.join(out, name));
  console.log(`${name} ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
