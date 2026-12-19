import path from "node:path";
import { readFile, writeFile, rm, access } from "node:fs/promises";
import { pathToFileURL } from "node:url";

const outDir = path.resolve("dist");
const ssrDir = path.resolve("dist-ssr");
const templateFile = path.join(outDir, ".prerender-template.html");

function verifySitemap(xml, routes, origin) {
  if (!/^<\?xml[^>]+\?>\s*<urlset\b[\s\S]*<\/urlset>\s*$/.test(xml)) {
    throw new Error("public/sitemap.xml is not a well-formed sitemap document");
  }
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  const expected = routes.map(route => origin + (route === "/" ? "/" : route)).sort();
  if (new Set(locs).size !== locs.length) throw new Error("Sitemap contains duplicate URLs");
  if (locs.some(url => !url.startsWith(origin + "/"))) throw new Error("Sitemap contains a URL on a different host");
  if (JSON.stringify(locs.sort()) !== JSON.stringify(expected)) throw new Error("Sitemap URLs do not exactly match the canonical public routes");
  if (/<lastmod>/.test(xml)) throw new Error("Remove unverified sitemap lastmod values");
}

async function verifyPage(route, file, html, origin) {
  const title = html.match(/<title>(.*?)<\/title>/s)?.[1];
  const description = html.match(/<meta name="description" content="([^"]*)"/i)?.[1];
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  const rootCount = (html.match(/<div id="root">/g) || []).length;
  const expectedCanonical = origin + (route === "/" ? "/" : route);
  if (!title || !description || !canonical) throw new Error(`${route}: missing title, description, or canonical`);
  if (canonical !== expectedCanonical) throw new Error(`${route}: incorrect canonical ${canonical}`);
  if (h1s.length !== 1 || rootCount !== 1) throw new Error(`${route}: expected one H1 and one hydrated root`);
  if (/<meta name="robots" content="[^"]*noindex/i.test(html)) throw new Error(`${route}: public route is accidentally noindexed`);
  const body = html.split(/<body[^>]*>/i)[1]?.split(/<\/body>/i)[0] || "";
  const text = body.replace(/<script\b[\s\S]*?<\/script>/gi, "").replace(/<style\b[\s\S]*?<\/style>/gi, "").replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length < 100) throw new Error(`${route}: rendered body is not meaningful`);
  const jsonLd = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i)?.[1];
  if (!jsonLd) throw new Error(`${route}: missing JSON-LD`);
  const types = new Set(JSON.parse(jsonLd)["@graph"].map(entity => entity["@type"]));
  if (!types.has(route.startsWith("/work/") || route.startsWith("/insights/") ? "Article" : "WebPage")) throw new Error(`${route}: incorrect page schema`);
  if ((route !== "/") !== types.has("BreadcrumbList")) throw new Error(`${route}: breadcrumb schema mismatch`);
  if (route === "/" && (!types.has("Person") || !types.has("WebSite"))) throw new Error("Homepage is missing Person or WebSite schema");

  const refs = [
    ...[...html.matchAll(/<(?:img|script)\b[^>]*\bsrc="(\/[^"#?]+)"/gi)].map(match => match[1]),
    ...[...html.matchAll(/\bsrcset="([^"]+)"/gi)].flatMap(match => match[1].split(",").map(part => part.trim().split(/\s+/)[0])),
  ];
  for (const tag of html.match(/<link\b[^>]*>/gi) || []) {
    const rel = tag.match(/\brel="([^"]+)"/i)?.[1];
    const href = tag.match(/\bhref="(\/[^"#?]+)"/i)?.[1];
    if (href && ["stylesheet", "icon", "manifest", "preload"].includes(rel)) refs.push(href);
  }
  for (const ref of refs) {
    if (/\.(?:html?|xml)(?:$|\/)/i.test(ref) || ref === "/") continue;
    try { await access(path.join(outDir, ref.slice(1))); }
    catch { throw new Error(`${route}: broken local asset ${ref}`); }
  }
  return { title, description, canonical, h1: h1s[0][1].replace(/<[^>]*>/g, "").trim() };
}

try {
  const { prerenderRoutes: routes, metadata, origin, render } = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")));
  const xml = await readFile("public/sitemap.xml", "utf8");
  verifySitemap(xml, routes, origin);
  const template = await readFile(templateFile, "utf8");
  const summaries = [];
  for (const route of [...routes, "/404"]) {
    const markup = await render(route);
    if (!template.includes('<div id="root"></div>')) throw new Error("Missing React root placeholder");
    const html = template.replace("<!--page-head-->", metadata(route)).replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    const file = path.join(outDir, route === "/" ? "index.html" : `${route.slice(1)}.html`);
    await writeFile(file, html);
    if (route !== "/404") summaries.push(await verifyPage(route, file, html, origin));
    else {
      if (!/<meta name="robots" content="noindex">/i.test(html) || /<link rel="canonical"/i.test(html)) throw new Error("404 must be noindex and have no canonical");
      if (!/<h1\b[^>]*>Page not found<\/h1>/i.test(html)) throw new Error("404 page content is missing");
    }
    console.log(`Prerendered ${route} -> ${path.relative(outDir, file)}`);
  }
  if (new Set(summaries.map(page => page.title)).size !== routes.length) throw new Error("Public route titles are not unique");
  if (new Set(summaries.map(page => page.description)).size !== routes.length) throw new Error("Public route descriptions are not unique");
  const actualCanonicals = summaries.map(page => page.canonical).sort();
  const expectedCanonicals = routes.map(route => origin + (route === "/" ? "/" : route)).sort();
  if (JSON.stringify(actualCanonicals) !== JSON.stringify(expectedCanonicals)) throw new Error("Canonical URLs do not match the public route set");
  console.log(`Verified ${summaries.length} prerendered routes, metadata, JSON-LD, and local assets.`);
} finally {
  await rm(ssrDir, { recursive: true, force: true });
  await rm(templateFile, { force: true });
}
