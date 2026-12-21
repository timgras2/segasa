import assert from "node:assert/strict";
import sharp from "sharp";
import nextEnv from "@next/env";

nextEnv.loadEnvConfig(process.cwd());
const origin = process.argv[2] ?? "http://127.0.0.1:3196";
const published = process.env.NEXT_PUBLIC_SITE_URL;
const programme = "/services/programme";
const pages = new Map();

async function get(path, status = 200) {
  const response = await fetch(new URL(path, origin), { redirect: "manual" });
  assert.equal(response.status, status, path);
  return response;
}

for (const [path, title] of [
  ["/", "Segasa — Independent strategic AI consultancy"],
  [programme, "AI investment programme | Segasa"],
]) {
  const html = (await (await get(path)).text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
  pages.set(path, html);
  for (const tag of ["h1", "header", "footer"]) {
    assert.equal(html.split("<" + tag).length - 1, 1, path + " expected one " + tag);
  }
  assert.ok(html.includes("<title>" + title + "</title>"), path);
  assert.ok(html.includes('property="og:title" content="' + title + '"'), path);
  assert.match(html, /name="description" content="[^"]*leadership teams/i);
  assert.match(html, /property="og:image" content="[^"]+\/opengraph-image\.png/);
  assert.match(html, /property="og:image:alt" content="Segasa\. Cut through complexity\./);
  assert.match(html, /href="mailto:website@segasa.nl"[^>]*>website@segasa.nl/);
  assert.ok(html.includes('id="contact"'));
  if (!published) assert.match(html, /name="robots" content="noindex, nofollow"/);
  console.log("PASS", path, title);
}

for (const [path, html] of pages) {
  for (const [, href] of html.matchAll(/<a\b[^>]* href="([^"]+)"/g)) {
    const link = new URL(href, new URL(path, origin));
    if (link.origin !== new URL(origin).origin) continue;
    const target = pages.get(link.pathname);
    assert.ok(target, "Unknown route " + href);
    if (link.hash) assert.ok(target.includes('id="' + link.hash.slice(1) + '"'), href);
  }
}
const home = pages.get("/");
for (const id of ["programme", "services", "approach", "examples", "advisory", "about", "contact"]) {
  assert.ok(home.includes('id="' + id + '"'), id);
}
assert.match(home, /make AI practical\. Your team learns to test ideas with employees/);
assert.match(home, /Which AI idea deserves your next investment/);
assert.match(home, /Understand[\s\S]+Focus[\s\S]+Experiment[\s\S]+Scale/);
assert.match(home, /Payment run[\s\S]+Price mismatch[\s\S]+Missing order/);
assert.match(home, /Where’s my order\?[\s\S]+Manual[\s\S]+With AI/);
assert.match(home, /Tim Grasmaijer/);
assert.match(home, /What AI decision is/);
const detail = pages.get(programme);
assert.match(detail, /id="brief"[\s\S]+Where to use AI[\s\S]+Who decides[\s\S]+How to judge it/);
assert.match(detail, /id="adoption"[\s\S]+The next 90 days/);
assert.equal(detail.replace(/<[^>]+>/g, "").split("A possible 90-day programme").length, 2);
console.log("PASS Strategic copy, examples, anchors and adoption plan");

for (const [legacy, target] of [
  ["/services/discovery", programme],
  ["/services/implementation", programme + "#adoption"],
]) {
  const response = await get(legacy, 308);
  assert.equal(response.headers.get("location"), target);
  console.log("PASS 308", legacy, target);
}

const social = await get("/opengraph-image.png");
assert.match(social.headers.get("content-type"), /image\/png/);
const { width, height } = await sharp(Buffer.from(await social.arrayBuffer())).metadata();
assert.deepEqual([width, height], [1200, 630]);
const manifest = await (await get("/manifest.webmanifest")).json();
assert.equal(manifest.name, "Segasa — Independent strategic AI consultancy");
const sitemap = await (await get("/sitemap.xml")).text();
const locations = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]);
assert.deepEqual(locations, published ? [published, published + programme] : []);
if (!published) assert.match(await (await get("/robots.txt")).text(), /Disallow: \//);
assert.match(await (await get("/preview-missing-page", 404)).text(), /A clearer way back/);
console.log("PASS Social image, manifest, indexing policy and custom 404");
