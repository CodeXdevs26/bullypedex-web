#!/usr/bin/env node
/**
 * Screenshot a running route and compare it with a cached Figma frame render.
 *
 *   node scripts/figma-compare.mjs <nodeId> <route> [--base http://localhost:3000]
 *
 * Needs `node scripts/figma.mjs nodes|images <nodeId>` to have run (it is
 * called automatically if the cache is missing) and a dev server on --base.
 * Writes figma-cache/compare/<nodeId>.{actual,side,diff}.png and prints the
 * share of pixels that differ noticeably.
 */
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = join(ROOT, "figma-cache");
const CHROME =
  process.env.CHROME_BIN ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const args = process.argv.slice(2);
const baseIdx = args.indexOf("--base");
const base = baseIdx >= 0 ? args[baseIdx + 1] : "http://localhost:3000";
const [nodeId, route] = args.filter(
  (a, i) => !a.startsWith("--") && args[i - 1] !== "--base",
);
if (!nodeId || !route) {
  console.error("usage: node scripts/figma-compare.mjs <nodeId> <route>");
  process.exit(1);
}
const safe = nodeId.replace(/[:;]/g, "-");
const nodeFile = join(CACHE, "nodes", `${safe}.json`);
const refFile = join(CACHE, "images", `${safe}.png`);
for (const [cmd, f] of [
  ["nodes", nodeFile],
  ["images", refFile],
])
  if (!existsSync(f))
    execFileSync("node", [join(ROOT, "scripts/figma.mjs"), cmd, nodeId], {
      stdio: "inherit",
    });

const box = JSON.parse(readFileSync(nodeFile, "utf8")).document
  .absoluteBoundingBox;
const W = Math.round(box.width);
const H = Math.round(box.height);
const outDir = join(CACHE, "compare");
mkdirSync(outDir, { recursive: true });
const actualFile = join(outDir, `${safe}.actual.png`);

execFileSync(
  CHROME,
  [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    `--window-size=${W},${H}`,
    "--virtual-time-budget=8000",
    `--screenshot=${actualFile}`,
    `${base}${route}`,
  ],
  { stdio: "ignore" },
);

// Reference is rendered at scale=2; bring it to 1x so the pixels line up.
const ref = await sharp(refFile)
  .resize(W, H, { fit: "fill" })
  .removeAlpha()
  .raw()
  .toBuffer();
const act = await sharp(actualFile)
  .resize(W, H, { fit: "cover", position: "top" })
  .removeAlpha()
  .raw()
  .toBuffer();

const diff = Buffer.alloc(W * H * 3);
let off = 0;
for (let i = 0; i < W * H; i++) {
  const d =
    Math.abs(ref[i * 3] - act[i * 3]) +
    Math.abs(ref[i * 3 + 1] - act[i * 3 + 1]) +
    Math.abs(ref[i * 3 + 2] - act[i * 3 + 2]);
  const hit = d > 60;
  if (hit) off++;
  // faded reference underneath, mismatches in red
  const g = Math.round(ref[i * 3 + 1] * 0.25 + 190);
  diff[i * 3] = hit ? 255 : g;
  diff[i * 3 + 1] = hit ? 0 : g;
  diff[i * 3 + 2] = hit ? 0 : g;
}
await sharp(diff, { raw: { width: W, height: H, channels: 3 } })
  .png()
  .toFile(join(outDir, `${safe}.diff.png`));
await sharp({
  create: { width: W * 2 + 20, height: H, channels: 3, background: "#ff00ff" },
})
  .composite([
    {
      input: await sharp(ref, { raw: { width: W, height: H, channels: 3 } })
        .png()
        .toBuffer(),
      left: 0,
      top: 0,
    },
    {
      input: await sharp(act, { raw: { width: W, height: H, channels: 3 } })
        .png()
        .toBuffer(),
      left: W + 20,
      top: 0,
    },
  ])
  .png()
  .toFile(join(outDir, `${safe}.side.png`));

console.log(
  `${nodeId} vs ${route}: ${W}x${H}, ${((off / (W * H)) * 100).toFixed(2)}% pixels differ`,
);
console.log(
  `side-by-side: figma-cache/compare/${safe}.side.png (left = Figma, right = app)`,
);
console.log(`diff:         figma-cache/compare/${safe}.diff.png`);
