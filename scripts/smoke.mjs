import { chromium } from "playwright-core";
import fs from "node:fs";

const routes = [
  "/",
  "/about",
  "/people",
  "/membership",
  "/membership?tier=corporate",
  "/events",
  "/events/kiu-annual-inter-firm-moot-competition",
  "/events/makerere-university-data-protection-dialogue",
  "/events/courtesy-visit-to-pdpo",
  "/events/big-tech-accountability-summit",
  "/resources",
  "/publications",
  "/gallery",
  "/knowledge",
  "/news",
  "/news/kiu-annual-inter-firm-moot-competition",
  "/news/makerere-university-data-protection-dialogue",
  "/news/courtesy-visit-to-pdpo",
  "/news/big-tech-accountability-summit",
  "/community",
  "/contact",
  "/privacy",
  "/cookies",
  "/this-page-does-not-exist",
];
const baseUrl = process.env.BASE_URL || "http://localhost:5173";
const outDir = ".qa";
fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });

const exe = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const browser = await chromium.launch({ executablePath: exe });
const problems = [];
const name = (route) => (route === "/" ? "home" : route.split("?")[0].slice(1).replaceAll("/", "-"));

async function visit(page, route, viewport, suffix = "") {
  const errors = [];
  const onConsole = (msg) => { if (msg.type() === "error") errors.push(msg.text()); };
  const onError = (err) => errors.push(err.message);
  page.on("console", onConsole);
  page.on("pageerror", onError);
  await page.goto(`${baseUrl}${route}`, { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }));
  await page.waitForTimeout(600);
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(250);
  const broken = await page.$$eval("img", (imgs) =>
    imgs.filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute("src"))
  );
  const h1 = await page.locator("h1").first().textContent().catch(() => null);
  await page.screenshot({ path: `${outDir}/${name(route)}-${viewport.width}${suffix}.png`, fullPage: true });
  page.off("console", onConsole);
  page.off("pageerror", onError);
  if (errors.length || broken.length || !h1) problems.push({ route, errors, broken, h1 });
  console.log(`${route} [${viewport.width}] ${errors.length ? "CONSOLE ERRORS" : "ok"}${broken.length ? " BROKEN IMAGES " + broken.join(",") : ""}`);
}

const desktop = { width: 1440, height: 900 };
const ctx = await browser.newContext({ viewport: desktop });
const page = await ctx.newPage();
for (const route of routes) await visit(page, route, desktop);
for (const [from, to] of [["/team", "/people"], ["/join-the-forum", "/membership"], ["/downloads", "/publications"], ["/groups", "/community"], ["/notifications", "/news"]]) {
  await page.goto(`${baseUrl}${from}`, { waitUntil: "networkidle" });
  const path = new URL(page.url()).pathname;
  console.log(`redirect ${from} -> ${path} ${path === to ? "ok" : "MISMATCH"}`);
  if (path !== to) problems.push({ route: from, errors: [`redirected to ${path}`], broken: [], h1: null });
}
await ctx.close();

const mobile = { width: 390, height: 844 };
const mctx = await browser.newContext({ viewport: mobile, isMobile: true, hasTouch: true });
const mpage = await mctx.newPage();
await visit(mpage, "/", mobile, "-mobile");
await mpage.getByRole("button", { name: /menu/i }).click();
await mpage.waitForTimeout(500);
await mpage.screenshot({ path: `${outDir}/home-390-menu.png`, fullPage: false });
const menuVisible = await mpage.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "News Updates" }).isVisible();
console.log(`mobile menu ${menuVisible ? "opens and shows 'News Updates'" : "FAILED"}`);
if (!menuVisible) problems.push({ route: "/ mobile menu", errors: ["menu did not open"], broken: [], h1: null });
for (const route of ["/membership", "/resources", "/gallery", "/contact"]) await visit(mpage, route, mobile, "-mobile");
await mctx.close();
await browser.close();

console.log(problems.length ? `\nPROBLEMS:\n${JSON.stringify(problems, null, 2)}` : "\nAll routes clean: no console errors, no broken images.");
process.exit(problems.length ? 1 : 0);
