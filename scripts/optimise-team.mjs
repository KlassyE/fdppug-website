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
];

for (const [file, name] of jobs) {
  const input = path.join(src, file);
  const out = path.join(outDir, `${name}.webp`);
  const info = await sharp(input)
    .rotate()
    .resize({ width: 800, height: 1000, fit: "cover", position: "top" })
    .webp({ quality: 80, effort: 5 })
    .toFile(out);
  console.log(`${name}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
