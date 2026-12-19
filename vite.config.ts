import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "node:path";
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { metadata, pages } from "./src/data/metadata";

// Legacy portfolio files stay in the repository. Only approved public assets ship.
const publicAssets = [
  "abdulhazeem-profile.jpg", "abdulhazeem-resume.pdf", "favicon.svg", "robots.txt",
  "images/portraits/hero-480.webp", "images/portraits/hero-800.webp", "images/portraits/hero-1200.webp",
  "images/portraits/about-480.webp", "images/portraits/about-800.webp", "images/portraits/about-1200.webp",
  "site.webmanifest", "sitemap.xml", "images/hazeem-icon.png", "images/hazeem-social.jpg",
  "images/pendpay/wallet.webp", "images/pendpay/contracts.webp", "images/pendpay/activity.webp",
  "images/pendpay/wallet-320.webp", "images/pendpay/wallet-640.webp",
  "images/pendpay/contracts-320.webp", "images/pendpay/contracts-640.webp",
  "images/pendpay/activity-320.webp", "images/pendpay/activity-640.webp",
  "images/parcsal/for-senders.webp", "images/parcsal/for-senders-600.webp", "images/parcsal/for-senders-1200.webp",
  "images/parcsal/browse.webp", "images/parcsal/track.webp",
  "images/bunitas/service-confirmation-1000.webp", "images/bunitas/service-confirmation-1600.webp",
  "images/bunitas/service-catalogue-1000.webp", "images/bunitas/service-catalogue-1600.webp",
  "images/bunitas/find-a-pro-1000.webp", "images/bunitas/find-a-pro-1600.webp",
  "images/bunitas/appointment-detail-1000.webp", "images/bunitas/appointment-detail-1600.webp",
];

// Serve real HTML metadata on direct visits and to social crawlers. Route links use
// document navigation, so there is a single source of head tags and GA page views.
function pageHeads(): Plugin {
  let ssrBuild = false;
  return {
    name: "consultancy-pages",
    configResolved(config) { ssrBuild = Boolean(config.build.ssr); },
    transformIndexHtml(html, ctx) {
      if (!ctx.server) return html;
      const route = (ctx.originalUrl || "/").split("?")[0].replace(/\/$/, "") || "/";
      return html.replace("<!--page-head-->", metadata(route));
    },
    configurePreviewServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.method !== "GET" && req.method !== "HEAD") return next();
        const pathname = decodeURIComponent(new URL(req.url || "/", "http://localhost").pathname).replace(/\/+$/, "") || "/";
        if (Object.prototype.hasOwnProperty.call(pages, pathname) || path.extname(pathname)) return next();
        const notFound = readFileSync(path.resolve("dist/404.html"));
        res.statusCode = 404;
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.end(req.method === "HEAD" ? undefined : notFound);
      });
    },
    writeBundle(options) {
      if (ssrBuild) return;
      const out = options.dir || "dist";
      for (const asset of publicAssets) {
        const file = path.join(out, asset);
        mkdirSync(path.dirname(file), { recursive: true });
        copyFileSync(path.resolve("public", asset), file);
      }
      const template = readFileSync(path.join(out, "index.html"), "utf8");
      if (!template.includes("<!--page-head-->")) throw new Error("Missing page metadata slot");
      writeFileSync(path.join(out, ".prerender-template.html"), template);
      for (const route of [...Object.keys(pages), "/404"]) {
        const file = path.join(out, route === "/" ? "index.html" : route.slice(1) + ".html");
        mkdirSync(path.dirname(file), { recursive: true });
        writeFileSync(file, template.replace("<!--page-head-->", metadata(route)));
      }
    },
  };
}

export default defineConfig({
  server: { host: "::", port: 8080 },
  build: { copyPublicDir: false },
  plugins: [react(), pageHeads()],
  resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
});
