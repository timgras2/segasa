import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const { headline, descriptor, payoff } = JSON.parse(
  await readFile("src/content/social.json", "utf8"),
);
const logo = await sharp("public/brand/08-wordmark/segasa-wordmark-canvas-v1.1.svg")
  .resize(152).png().toBuffer();
const layers = [{ input: logo, left: 68, top: 54 }];

async function label(text, size, top, color = "#F1F0E7") {
  const { data, info } = await sharp({
    text: {
      text: `<span foreground="${color}">${text.replaceAll("&", "&amp;").replaceAll("<", "&lt;")}</span>`,
      font: `Plus Jakarta Sans ${size > 32 ? "Bold" : "Medium"} ${size}`,
      fontfile: resolve("src/fonts/PlusJakartaSans.ttf"),
      rgba: true,
      dpi: 72,
    },
  }).png().toBuffer({ resolveWithObject: true });
  if (info.width > 632) throw Error(`Headline too wide: ${text}`);
  layers.push({ input: data, left: 68, top });
  return info.width;
}
await label(descriptor.toUpperCase(), 15, 152, "#B8DA86");
await label(headline[0], 82, 208);
const width = await label(headline[1].replace(/\.$/, ""), 82, 308);
layers.push({
  input: Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12"><circle cx="6" cy="6" r="6" fill="#B8DA86"/></svg>'),
  left: 68 + width + 6,
  top: 359,
});
await label(payoff, 21, 472);
await sharp("public/brand/01-hero/segasa-hero-luminous-cut-desktop-v1.1.webp")
  .resize(1200, 630, { fit: "fill" })
  .composite(layers).png({ compressionLevel: 9 }).toFile("src/app/opengraph-image.png");
await writeFile("src/app/opengraph-image.alt.txt", `Segasa. ${headline.join(" ")} ${payoff}\n`);
