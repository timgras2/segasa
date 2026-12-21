import { createHash } from "node:crypto";
import { readdir, readFile } from "node:fs/promises";
import { join, relative } from "node:path";
import assert from "node:assert/strict";

const root = process.cwd();
const production = join(root, "public", "brand");
const source = join(root, "Brand system", "Segasa-Website-Assets-v1.1");
const hash = (buffer) => createHash("sha256").update(buffer).digest("hex");
let assets = 0;
let compositions = 0;

for (const entry of await readdir(production, { withFileTypes: true })) {
  if (!entry.isDirectory() || !/^0[1-8]-/.test(entry.name)) continue;
  for (const file of await readdir(join(production, entry.name))) {
    if (!/\.(svg|webp)$/.test(file)) continue;
    const path = join(entry.name, file);
    const deployed = await readFile(join(production, path));
    const original = await readFile(join(source, path));
    assert.equal(hash(deployed), hash(original), `Artwork changed: ${path}`);
    assets++;

    if (/^0[45]-/.test(entry.name)) {
      const svg = deployed.toString();
      const widths = [...svg.matchAll(/stroke-width="([^"]+)"/g)].map(
        (match) => match[1],
      );
      assert.deepEqual(
        widths,
        ["2.4"],
        `Expected one shared uniform stroke: ${path}`,
      );
      assert.equal(
        (svg.match(/<path /g) ?? []).length,
        12,
        `Expected 12 curves: ${path}`,
      );
      assert.ok(
        !/<path[^>]+(?:transform|stroke-width|style)=/.test(svg),
        `Per-path override: ${path}`,
      );
      compositions++;
    }
    if (/^07-/.test(entry.name)) {
      assert.match(
        deployed.toString(),
        /viewBox="0 0 24 24"/,
        `Icon viewBox: ${path}`,
      );
    }
    if (/^08-/.test(entry.name)) {
      assert.match(
        deployed.toString(),
        /outfit-medium-500/,
        `Wordmark outlines: ${path}`,
      );
      assert.ok(
        !/<text\b/.test(deployed.toString()),
        `Unexpected live font in wordmark: ${path}`,
      );
    }
  }
}

const font = join(root, "src", "fonts", "PlusJakartaSans.ttf");
assert.equal(
  hash(await readFile(font)),
  hash(await readFile(join(source, "source", "fonts", "PlusJakartaSans.ttf"))),
  `Font changed: ${relative(root, font)}`,
);
console.log(
  `PASS: ${assets} production assets match their supplied originals byte for byte.`,
);
console.log(
  `PASS: ${compositions} multi-line compositions preserve 12 paths and one shared 2.4 stroke.`,
);
console.log(
  "PASS: Icon viewBoxes, outlined Outfit wordmarks and local Plus Jakarta Sans verified.",
);
