// SEO gate for the static export. Runs in CI after `npm run build` and fails the
// deploy if any page breaks a basic on-page SEO rule. Usage: node scripts/seo-check.mjs out
import { promises as fs } from "node:fs";
import path from "node:path";

const OUT = path.resolve(process.argv[2] ?? "out");
const SITE = "https://sizerule.com";
const LOCALES = ["es", "pt", "de"];

const errors = [];
const warnings = [];

async function findPages(dir) {
  const pages = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) {
      if (e.name === "_next" || e.name === "404" || e.name === "_not-found") continue;
      pages.push(...(await findPages(full)));
    } else if (e.name === "index.html") {
      pages.push(full);
    }
  }
  return pages;
}

const decode = (s) =>
  s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
const attr = (tag, name) => tag.match(new RegExp(`${name}="([^"]*)"`))?.[1];

const pages = await findPages(OUT);
const hreflangMap = new Map(); // url -> [{lang, href}]

for (const file of pages) {
  const rel = path.relative(OUT, path.dirname(file)).split(path.sep).join("/");
  const urlPath = rel ? `/${rel}/` : "/";
  const url = SITE + urlPath;
  const html = await fs.readFile(file, "utf8");
  const err = (m) => errors.push(`${urlPath}: ${m}`);
  const warn = (m) => warnings.push(`${urlPath}: ${m}`);

  // <html lang>
  const lang = html.match(/<html[^>]*\slang="([^"]+)"/)?.[1];
  const expected = LOCALES.find((l) => urlPath.startsWith(`/${l}/`)) ?? "en";
  if (lang !== expected) err(`<html lang="${lang}"> should be "${expected}"`);

  // <title>
  const title = decode(html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "");
  if (!title) err("missing <title>");
  if ((title.match(/SizeRule/g) ?? []).length > 1) err(`brand repeated in title: "${title}"`);
  if (title.length > 70) warn(`title is ${title.length} chars (Google shows ~60)`);

  // meta description
  const descTag = html.match(/<meta name="description"[^>]*>/)?.[0];
  const desc = descTag ? decode(attr(descTag, "content") ?? "") : "";
  if (!desc) err("missing meta description");
  else if (desc.length > 160) err(`meta description is ${desc.length} chars (max 160)`);
  else if (desc.length < 70) warn(`meta description is only ${desc.length} chars`);

  // robots
  const robotsTag = html.match(/<meta name="robots"[^>]*>/)?.[0];
  if (robotsTag && /noindex/.test(attr(robotsTag, "content") ?? "")) err("page is noindex");

  // canonical
  const canonical = attr(html.match(/<link rel="canonical"[^>]*>/)?.[0] ?? "", "href");
  if (!canonical) err("missing canonical");
  else if (canonical !== url) err(`canonical ${canonical} != ${url}`);

  // headings
  const h1s = html.match(/<h1[\s>]/g) ?? [];
  if (h1s.length !== 1) err(`${h1s.length} <h1> tags (need exactly 1)`);

  // images
  for (const img of html.match(/<img[^>]*>/g) ?? []) {
    if (!/\salt="[^"]+"/.test(img)) err(`image without alt: ${attr(img, "src")}`);
  }

  // structured data must parse
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(m[1]);
    } catch {
      err("invalid JSON-LD block");
    }
  }

  // Open Graph
  if (!/<meta property="og:image"/.test(html)) warn("missing og:image");

  const alternates = [...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map(
    (m) => ({ lang: m[1], href: m[2] })
  );
  hreflangMap.set(url, alternates);
}

// hreflang must be reciprocal and point at real pages
for (const [url, alts] of hreflangMap) {
  for (const { lang, href } of alts) {
    if (!hreflangMap.has(href)) {
      errors.push(`${url}: hreflang ${lang} -> ${href} is not a built page`);
    } else if (lang !== "x-default" && !hreflangMap.get(href).some((a) => a.href === url)) {
      errors.push(`${url}: hreflang ${lang} -> ${href} has no return link`);
    }
  }
}

// Sitemap must list every page and nothing else
const sitemap = await fs.readFile(path.join(OUT, "sitemap.xml"), "utf8");
const sitemapUrls = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]));
for (const url of hreflangMap.keys()) if (!sitemapUrls.has(url)) errors.push(`${url}: missing from sitemap.xml`);
for (const url of sitemapUrls) if (!hreflangMap.has(url)) errors.push(`sitemap.xml lists ${url} but it was not built`);

for (const f of ["robots.txt", "llms.txt", "favicon.ico", "404.html"]) {
  try {
    await fs.access(path.join(OUT, f));
  } catch {
    errors.push(`missing /${f}`);
  }
}

console.log(`SEO check: ${pages.length} pages, ${errors.length} errors, ${warnings.length} warnings`);
for (const w of warnings) console.log(`  warn  ${w}`);
for (const e of errors) console.log(`  ERROR ${e}`);
process.exit(errors.length ? 1 : 0);
