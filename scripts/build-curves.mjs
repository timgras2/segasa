import { mkdir, readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

// All edges come from the supplied cubic. Rotation and scale place the same
// gesture in the frame. Only the spacing changes between successive impressions.
const { geometry, colors } = JSON.parse(await readFile(
  "Brand system/Segasa-Website-Assets-v1.1/tokens.json", "utf8",
));
const { forest, sage, growth, canvas } = colors;
const output = "public/brand/cut";
const source = "Brand system/Cut";
await Promise.all([source, output].map(path => mkdir(path, { recursive: true })));

function master(form, mobile) {
  const view = mobile ? "620 170 820 730" : "0 0 1440 900";
  const opening = form === "sweep";
  const lines = Array.from({ length: geometry.multiline_count - 1 }, (_, index) => {
    const n = index + 1;
    const spread = opening ? 19 * n + 2.5 * n ** 2 : 42 * n;
    const rotation = form === "discovery" ? n * 1.96 : form === "implementation" ? -n * 1.48 : -n * 1.1;
    const opacity = opening ? .68 - index * .05 : .9 - index * .046;
    return `<use xlink:href="#signature" transform="translate(${spread} ${spread * .35}) rotate(${rotation} 840 340)" opacity="${opacity.toFixed(3)}"/>`;
  }).join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${mobile ? 820 : 1440}" height="${mobile ? 730 : 900}" viewBox="${view}">
  <defs>
    <path id="signature" d="${geometry.signature}"/>
    <linearGradient id="depth" x2="95%" y2="65%">
      <stop stop-color="${forest}"/><stop offset=".48" stop-color="#0e221e"/><stop offset="1" stop-color="#081b17"/>
    </linearGradient>
    <linearGradient id="edge" x1="0" x2="1" y1="0" y2="0">
      <stop stop-color="${forest}"/><stop offset=".24" stop-color="${growth}"/>
      <stop offset=".42" stop-color="${canvas}"/><stop offset=".68" stop-color="${growth}"/>
      <stop offset="1" stop-color="${sage}"/>
    </linearGradient>
    <radialGradient id="light" cx=".46" cy=".2" r=".65">
      <stop stop-color="${growth}" stop-opacity=".15"/><stop offset=".52" stop-color="${sage}" stop-opacity=".04"/>
      <stop offset="1" stop-color="${forest}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="field" x2=".28" y2="1">
      <stop stop-color="#213f33"/><stop offset=".52" stop-color="${forest}"/><stop offset=".82" stop-color="#071915"/><stop offset="1" stop-color="${forest}"/>
    </linearGradient>
    <clipPath id="opening"><path d="${geometry.signature} V1600 H80Z"/></clipPath>
    <filter id="soft" x="-60%" y="-100%" width="220%" height="300%"><feGaussianBlur stdDeviation="58"/></filter>
    <filter id="close" x="-50%" y="-80%" width="200%" height="260%"><feGaussianBlur stdDeviation="14"/></filter>
    <filter id="fine" x="-10%" y="-50%" width="120%" height="200%"><feGaussianBlur stdDeviation="3"/></filter>
  </defs>
  <rect width="1440" height="900" fill="url(#depth)"/>
  <g transform="translate(470 974) rotate(-12) scale(1.05) translate(-80 -720)">
    <g clip-path="url(#opening)">
      <rect x="80" y="128" width="1280" height="1040" fill="url(#field)"/>
      <rect x="80" y="128" width="1280" height="960" fill="url(#light)"/>
      <path d="${geometry.signature}" fill="none" stroke="#00150f" opacity=".32" transform="translate(110 160)" stroke-width="142" filter="url(#soft)"/>
      <g fill="none" stroke="url(#edge)" stroke-width="${geometry.multiline_stroke}" stroke-linecap="round">
        ${lines}
      </g>
      <g fill="none" stroke="url(#edge)" opacity="${opening ? 1 : .26}">
        <use xlink:href="#signature" stroke-width="95" opacity=".46" filter="url(#soft)"/>
        <use xlink:href="#signature" stroke-width="20" opacity=".70" filter="url(#close)"/>
        <use xlink:href="#signature" stroke-width="5" opacity=".76" filter="url(#fine)"/>
      </g>
    </g>
    <use xlink:href="#signature" stroke="url(#edge)" stroke-width="${geometry.multiline_stroke}" fill="none"/>
  </g>
</svg>`;
}

for (const form of ["sweep", "discovery", "implementation"]) {
  for (const mobile of [false, true]) {
    const file = form + (mobile ? "-mobile" : "");
    const svg = master(form, mobile);
    await writeFile(`${source}/${file}.svg`, svg);
    const { data, info } = await sharp(Buffer.from(svg), { density: mobile ? 96 : 120 })
      .removeAlpha().raw().toBuffer({ resolveWithObject: true });
    // Fine, repeatable grain breaks up colour bands on the large dark surface.
    let seed = 42;
    for (let i = 0; i < data.length; i += 3) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const grain = Math.round((seed / 2 ** 32 - .5) * (data[i] > 45 ? 15 : 6));
      for (let c = i; c < i + 3; c++) data[c] = Math.min(255, Math.max(0, data[c] + grain));
    }
    await sharp(data, { raw: info }).webp({ quality: 91 }).toFile(`${output}/${file}.webp`);
  }
}

