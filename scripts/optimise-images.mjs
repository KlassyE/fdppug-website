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
  ["Makerere University Data Protection Dialogue3.jpeg", "makerere-group-hall", 1800],
  ["Makerere University Data Protection Dialogue 4.jpeg", "makerere-audience", 1800],
  ["BTA Summit.jpeg", "bta-summit-panel", 1800],
  ["Bta summit Namugera Joel.jpeg", "bta-joel-podium", 1800],
  ["Daisy Bigabwa, Maria Nanyongo (DPO Privacy Centre EA) and Namugera Joel at BTA.jpeg", "bta-daisy-maria-joel", 1800],
  ["Group photo at BTA.jpeg", "bta-group", 1800],
  ["Raymond Amumpaire, member of FDPPUG, Patricia Ainembabazi, Policy and Advocacy Officer at CIPESA  and Yasmin Ahmed, Co-Founder and Director of Programs of Femitech Law Initiative.jpeg", "bta-speakers", 1800],
  ["KIU annual ALhajji Hassan Basajjabalaba Inter-firm moot competition 1.jpeg", "kiu-moot-judges", 1800],
  ["KIU annual ALhajji Hassan Basajjabalaba Inter-firm moot competition 2.jpeg", "kiu-moot-panel", 1800],
  ["KIU annual ALhajji Hassan Basajjabalaba Inter-firm moot competition 3.jpeg", "kiu-moot-group", 1800],
  ["KIU annual ALhajji Hassan Basajjabalaba Inter-firm moot competition 4.jpeg", "kiu-moot-panel-wide", 1800],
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
