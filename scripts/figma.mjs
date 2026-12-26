#!/usr/bin/env node
/**
 * Figma REST helper with an on-disk cache (figma-cache/).
 *
 *   node scripts/figma.mjs file                 # GET /v1/files/:key?depth=3
 *   node scripts/figma.mjs nodes <id> [id...]   # GET /v1/files/:key/nodes?ids=
 *   node scripts/figma.mjs images <id> [id...]  # GET /v1/images/:key?ids=&scale=2 + PNG download
 *   node scripts/figma.mjs spec <id> [--depth N] # compact layout/style tree (reads cached node)
 *   node scripts/figma.mjs fill <imageRefPrefix> <out> # download an image fill's original bitmap
 *   node scripts/figma.mjs frames               # write figma-cache/frames.json (screen manifest)
 *   node scripts/figma.mjs prefetch             # nodes + images for every manifest screen, few requests
 *   node scripts/figma.mjs styles               # list style map from the cached file
 *
 * Add --force to bypass the cache. The token is read from FIGMA_TOKEN in .env
 * and only ever sent as the X-Figma-Token header.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const CACHE = join(ROOT, "figma-cache");
const FILE_KEY = "hliDOSMww0XoIHqegoNWVr";
const API = "https://api.figma.com/v1";
// Each request counts against the token's monthly quota, so ask for as many
// ids per request as the URL comfortably allows.
const BATCH = 80;
// Rendering is slower than reading JSON; keep image batches under Figma's render timeout.
const IMAGE_BATCH = 30;

const args = process.argv.slice(2);
const force = args.includes("--force");
const depthIdx = args.indexOf("--depth");
const specDepth = depthIdx >= 0 ? Number(args[depthIdx + 1]) : 99;
const positional = args.filter(
  (a, i) => !a.startsWith("--") && args[i - 1] !== "--depth",
);
const [cmd, ...ids] = positional;

const safe = (id) => id.replace(/[:;]/g, "-");
const ensure = (p) => mkdirSync(p, { recursive: true });

function token() {
  if (process.env.FIGMA_TOKEN) return process.env.FIGMA_TOKEN;
  const env = readFileSync(join(ROOT, ".env"), "utf8");
  const m = env.match(/^FIGMA_TOKEN=(.*)$/m);
  if (!m) throw new Error("FIGMA_TOKEN missing from .env");
  return m[1].trim().replace(/^["']|["']$/g, "");
}

async function api(path, attempt = 0) {
  const res = await fetch(`${API}${path}`, {
    headers: { "X-Figma-Token": token() },
  });
  if (res.status === 429 && attempt < 5) {
    const wait = Number(res.headers.get("retry-after") ?? 2 ** attempt * 5);
    // Starter/"low" seats get a small monthly quota on files/nodes/images;
    // when it is spent Retry-After is days long, so fail instead of sleeping.
    if (wait > 120)
      throw new Error(
        `Figma quota exhausted (plan=${res.headers.get("x-figma-plan-tier")}, limit=${res.headers.get("x-figma-rate-limit-type")}); retry after ${new Date(Date.now() + wait * 1000).toISOString()}. Cached data in figma-cache/ still works.`,
      );
    console.error(`429 rate limited, waiting ${wait}s`);
    await new Promise((r) => setTimeout(r, wait * 1000));
    return api(path, attempt + 1);
  }
  if (!res.ok) throw new Error(`${res.status} ${path}: ${await res.text()}`);
  return res.json();
}

async function cachedJson(file, path) {
  if (!force && existsSync(file)) return JSON.parse(readFileSync(file, "utf8"));
  ensure(dirname(file));
  const data = await api(path);
  writeFileSync(file, JSON.stringify(data));
  return data;
}

async function getNodes(list) {
  const todo = force
    ? list
    : list.filter(
        (id) => !existsSync(join(CACHE, "nodes", `${safe(id)}.json`)),
      );
  for (let i = 0; i < todo.length; i += BATCH) {
    const batch = todo.slice(i, i + BATCH);
    const data = await api(
      `/files/${FILE_KEY}/nodes?ids=${encodeURIComponent(batch.join(","))}`,
    );
    ensure(join(CACHE, "nodes"));
    for (const id of batch) {
      const node = data.nodes[id];
      if (!node) {
        console.error(`node ${id} not found`);
        continue;
      }
      writeFileSync(
        join(CACHE, "nodes", `${safe(id)}.json`),
        JSON.stringify({ ...node, _fetchedAt: new Date().toISOString() }),
      );
    }
  }
  return list.map((id) => join(CACHE, "nodes", `${safe(id)}.json`));
}

async function getImages(list) {
  ensure(join(CACHE, "images"));
  const todo = force
    ? list
    : list.filter(
        (id) => !existsSync(join(CACHE, "images", `${safe(id)}.png`)),
      );
  for (let i = 0; i < todo.length; i += IMAGE_BATCH) {
    const batch = todo.slice(i, i + IMAGE_BATCH);
    const data = await api(
      `/images/${FILE_KEY}?ids=${encodeURIComponent(batch.join(","))}&scale=2&format=png`,
    );
    writeFileSync(
      join(CACHE, "images", `urls-${safe(batch[0])}.json`),
      JSON.stringify(data),
    );
    for (const id of batch) {
      const url = data.images?.[id];
      if (!url) {
        console.error(`no image for ${id}`);
        continue;
      }
      const png = await fetch(url);
      writeFileSync(
        join(CACHE, "images", `${safe(id)}.png`),
        Buffer.from(await png.arrayBuffer()),
      );
    }
  }
  return list.map((id) => join(CACHE, "images", `${safe(id)}.png`));
}

/** Every 768px+ screen frame on the Admin and User pages, with its section. */
async function frameManifest() {
  const file = await cachedJson(
    join(CACHE, "file-depth3.json"),
    `/files/${FILE_KEY}?depth=3`,
  );
  const pages = ["Admin Dashboard", "User's Website and App"];
  const out = [];
  for (const page of file.document.children) {
    if (!pages.some((p) => page.name.includes(p))) continue;
    for (const section of page.children ?? []) {
      const kids = section.type === "SECTION" ? section.children : [section];
      for (const f of kids ?? []) {
        const b = f.absoluteBoundingBox;
        if (f.type !== "FRAME" || !b || b.width < 768 || b.height < 600)
          continue;
        out.push({
          id: f.id,
          name: f.name,
          page: page.name,
          section: section.type === "SECTION" ? section.name : null,
          width: b.width,
          height: Math.round(b.height),
        });
      }
    }
  }
  writeFileSync(join(CACHE, "frames.json"), JSON.stringify(out, null, 1));
  return out;
}

/* ---------- compact spec printer ---------- */
const hex = (c, o = 1) => {
  const h = (v) =>
    Math.round(v * 255)
      .toString(16)
      .padStart(2, "0");
  const a = (c.a ?? 1) * o;
  return `#${h(c.r)}${h(c.g)}${h(c.b)}${a < 1 ? h(a) : ""}`;
};
const paint = (p) => {
  if (p.visible === false) return null;
  if (p.type === "SOLID") return hex(p.color, p.opacity ?? 1);
  if (p.type.startsWith("GRADIENT"))
    return `${p.type.replace("GRADIENT_", "").toLowerCase()}(${p.gradientStops
      .map((s) => `${hex(s.color)} ${Math.round(s.position * 100)}%`)
      .join(", ")})`;
  if (p.type === "IMAGE")
    return `image:${p.imageRef?.slice(0, 8)}/${p.scaleMode}`;
  return p.type;
};
const r = (n) => Math.round(n * 100) / 100;

function describe(n, origin) {
  const b = n.absoluteBoundingBox;
  const parts = [`${n.type} "${n.name}"`];
  if (n.isMask) parts.push("MASK(not painted)");
  if (n.blendMode && !["PASS_THROUGH", "NORMAL"].includes(n.blendMode))
    parts.push(`blend=${n.blendMode}`);
  if (b)
    parts.push(
      `@${r(b.x - origin.x)},${r(b.y - origin.y)} ${r(b.width)}x${r(b.height)}`,
    );
  if (n.layoutMode && n.layoutMode !== "NONE") {
    const pad = [n.paddingTop, n.paddingRight, n.paddingBottom, n.paddingLeft]
      .map((v) => v ?? 0)
      .join("/");
    parts.push(
      `flex-${n.layoutMode === "HORIZONTAL" ? "row" : "col"} gap=${n.itemSpacing ?? 0} pad=${pad} main=${n.primaryAxisAlignItems ?? "MIN"} cross=${n.counterAxisAlignItems ?? "MIN"}`,
    );
  }
  if (n.layoutSizingHorizontal || n.layoutSizingVertical)
    parts.push(`size=${n.layoutSizingHorizontal}/${n.layoutSizingVertical}`);
  const fills = (n.fills ?? []).map(paint).filter(Boolean);
  if (fills.length && n.type !== "TEXT") parts.push(`bg=${fills.join("+")}`);
  const strokes = (n.strokes ?? []).map(paint).filter(Boolean);
  if (strokes.length)
    parts.push(
      `border=${n.strokeWeight ?? 1}px ${strokes.join("+")}${n.strokeAlign ? ` ${n.strokeAlign.toLowerCase()}` : ""}`,
    );
  if (n.cornerRadius) parts.push(`radius=${n.cornerRadius}`);
  else if (n.rectangleCornerRadii)
    parts.push(`radius=${n.rectangleCornerRadii.join("/")}`);
  if (n.opacity != null && n.opacity < 1) parts.push(`opacity=${r(n.opacity)}`);
  for (const e of n.effects ?? []) {
    if (e.visible === false) continue;
    if (e.type.includes("SHADOW"))
      parts.push(
        `${e.type === "INNER_SHADOW" ? "inset-" : ""}shadow=${e.offset.x}/${e.offset.y}/${e.radius}/${e.spread ?? 0} ${hex(e.color)}`,
      );
    else parts.push(`${e.type.toLowerCase()}=${e.radius}`);
  }
  if (n.clipsContent) parts.push("clip");
  if (n.type === "TEXT") {
    const s = n.style ?? {};
    parts.push(
      `font=${s.fontFamily} ${s.fontWeight} ${s.fontSize}/${r(s.lineHeightPx ?? 0)} ls=${r(s.letterSpacing ?? 0)}${s.textCase ? ` ${s.textCase}` : ""}${s.textAlignHorizontal && s.textAlignHorizontal !== "LEFT" ? ` ${s.textAlignHorizontal}` : ""} color=${fills.join("+")}`,
    );
    const text = (n.characters ?? "").replace(/\n/g, "⏎");
    parts.push(`"${text.length > 140 ? `${text.slice(0, 140)}…` : text}"`);
  }
  if (n.type === "INSTANCE" && n.componentId)
    parts.push(`comp=${n.componentId}`);
  return parts.join("  ");
}

function printSpec(node, origin, depth, maxDepth, out) {
  if (node.visible === false) return;
  out.push(`${"  ".repeat(depth)}${node.id} ${describe(node, origin)}`);
  if (depth >= maxDepth) return;
  // Vector internals add noise without telling us anything about layout.
  if (
    ["VECTOR", "BOOLEAN_OPERATION", "LINE", "STAR", "ELLIPSE"].includes(
      node.type,
    )
  )
    return;
  for (const c of node.children ?? [])
    printSpec(c, origin, depth + 1, maxDepth, out);
}

/* ---------- commands ---------- */
const commands = {
  async file() {
    await cachedJson(
      join(CACHE, "file-depth3.json"),
      `/files/${FILE_KEY}?depth=3`,
    );
    console.log("cached figma-cache/file-depth3.json");
  },
  // The token only has file_content:read, so /files/:key/styles is off-limits;
  // the depth=3 file response carries the same style map.
  async styles() {
    const file = await cachedJson(
      join(CACHE, "file-depth3.json"),
      `/files/${FILE_KEY}?depth=3`,
    );
    for (const [id, s] of Object.entries(file.styles ?? {}))
      console.log(`${s.styleType.padEnd(6)} ${id.padEnd(14)} ${s.name}`);
  },
  async fill() {
    const [ref, out] = ids;
    const data = await cachedJson(
      join(CACHE, "image-fills.json"),
      `/files/${FILE_KEY}/images`,
    );
    const key = Object.keys(data.meta.images).find((k) => k.startsWith(ref));
    if (!key) throw new Error(`no image fill starting with ${ref}`);
    const res = await fetch(data.meta.images[key]);
    if (!res.ok) throw new Error(`${res.status} downloading ${key}`);
    ensure(dirname(join(ROOT, out)));
    writeFileSync(join(ROOT, out), Buffer.from(await res.arrayBuffer()));
    console.log(`${key} -> ${out}`);
  },
  async frames() {
    console.log(
      `${(await frameManifest()).length} screens -> figma-cache/frames.json`,
    );
  },
  // The token's monthly quota is tiny, so grab every screen in as few
  // requests as possible (~4 node calls + ~11 image calls for ~320 screens).
  async prefetch() {
    const list = (await frameManifest()).map((f) => f.id);
    await getNodes(list);
    await getImages(list);
    console.log(`prefetched ${list.length} screens`);
  },
  async nodes() {
    for (const f of await getNodes(ids)) console.log(f);
  },
  async images() {
    for (const f of await getImages(ids)) console.log(f);
  },
  async spec() {
    const [file] = await getNodes(ids.slice(0, 1));
    const { document: doc } = JSON.parse(readFileSync(file, "utf8"));
    const origin = doc.absoluteBoundingBox ?? { x: 0, y: 0 };
    const out = [];
    printSpec(doc, origin, 0, specDepth, out);
    const specFile = join(CACHE, "specs", `${safe(ids[0])}.txt`);
    ensure(dirname(specFile));
    writeFileSync(specFile, out.join("\n"));
    console.log(out.join("\n"));
  },
};

if (!commands[cmd]) {
  console.error(
    "usage: node scripts/figma.mjs <file|styles|nodes|images|spec> [ids...] [--force] [--depth N]",
  );
  process.exit(1);
}
await commands[cmd]();
