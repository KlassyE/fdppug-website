import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = "assets-source/events";
const galleryDir = "public/assets/gallery";
const heroDir = "public/assets/hero";
fs.mkdirSync(galleryDir, { recursive: true });
fs.mkdirSync(heroDir, { recursive: true });

const jobs = [
  ["BTA Summit  (Raymond Amumpaire).jpeg", "bta-panel", 1800],
  ["Courtesy Visit to PDPO.jpeg", "pdpo-visit", 1800],
  ["Davis Othieno and Namugera Joel Peter.jpeg", "bta-stage", 1800],
  ["Ivan Ojakol at Makerere University DAta Protection Dialogue.jpeg", "bta-panel-wide", 1800],
  ["Ivan Ojakol, Daisy Bigabwa and Dr. Oluminde Babalola.jpeg", "bta-trio", 1800],
  ["Ivan Ojakol.jpeg", "bta-speaker", 1800],
  ["Makerere University Data Protection Dialogue 2.jpeg", "makerere-group", 1800],
  ["Makerere University Data Protection Dialogue.jpeg", "makerere-panel", 1800],
];

for (const [file, name, width] of jobs) {
  const input = path.join(src, file);
  const out = path.join(galleryDir, `${name}.webp`);
  const info = await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 78, effort: 5 })
    .toFile(out);
  console.log(`${name}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}

const heroJobs = [
  ["Makerere University Data Protection Dialogue 2.jpeg", "community", 2200],
  ["Ivan Ojakol at Makerere University DAta Protection Dialogue.jpeg", "advocacy", 2200],
  ["Davis Othieno and Namugera Joel Peter.jpeg", "policy", 2200],
  ["Ivan Ojakol, Daisy Bigabwa and Dr. Oluminde Babalola.jpeg", "networking", 2200],
];

for (const [file, name, width] of heroJobs) {
  const input = path.join(src, file);
  const out = path.join(heroDir, `${name}.webp`);
  const info = await sharp(input)
    .rotate()
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 80, effort: 5 })
    .toFile(out);
  console.log(`hero/${name}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
