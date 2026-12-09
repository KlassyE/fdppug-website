import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const src = "assets-source/team";
const outDir = "public/assets/team";
fs.mkdirSync(outDir, { recursive: true });

const jobs = [
  ["Ojakol Ivan.jpeg", "ivan-ojakol"],
  ["Namugera Joel.jpeg", "joel-namugera"],
  ["Opio Isaac Peter.jpeg", "opio-isaac-peter"],
  ["Daisy Bigabwa.jpeg", "bigabwa-daisy", { left: 0, top: 350, width: 3648, height: 4560 }],
  ["Kenyangi Anitah.jpeg", "anita-kenyangi", { left: 0, top: 170, width: 720, height: 900 }],
  ["Frank.jpg", "frank-ssekamwa"],
];

for (const [file, name, crop] of jobs) {
  const input = path.join(src, file);
  const out = path.join(outDir, `${name}.webp`);
  let image = sharp(input).rotate();
  if (crop) image = image.extract(crop);
  const info = await image
    .resize({ width: 800, height: 1000, fit: "cover", position: "top" })
    .webp({ quality: 80, effort: 5 })
    .toFile(out);
  console.log(`${name}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
