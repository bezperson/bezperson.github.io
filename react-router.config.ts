import { copyFileSync, writeFileSync } from "node:fs";
import type { Config } from "@react-router/dev/config";
import { site } from "./app/lib/site.ts";

// Pages search engines should know about, most important first. The 404 page is not one of them.
const indexablePaths = ["/", "/consultations/", "/contact/"];

// Old addresses that no page of the new site sits on become tiny pages that send the visitor on (crawlers read the
// meta refresh). contact.html and consultations.html are not among them: GitHub Pages answers /contact with
// contact.html when that file exists, which would shadow the real page. Those, and /index.html, are sent on by the
// script in the <head> of every page instead (legacyScript in app/root.tsx).
const legacyPages: Record<string, string> = {
  "bezperson.html": "/",
  "about.html": "/consultations/",
};

const redirectPage = (to: string) =>
  `<!doctype html><html lang="uk"><head><meta charset="utf-8"><title>БезПерсон</title>` +
  `<meta http-equiv="refresh" content="0; url=${to}"><link rel="canonical" href="${site.url}${to}">` +
  `<meta name="robots" content="noindex"></head><body><script>location.replace(${JSON.stringify(to)}+location.hash)</script>` +
  `<a href="${to}">БезПерсон</a></body></html>`;

// sitemap.xml and robots.txt come from the same list and the URL in app/lib/site.ts, so they never go stale.
function writeStaticExtras(dir: string) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = indexablePaths.map((path) => `  <url><loc>${site.url}${path}</loc><lastmod>${today}</lastmod></url>`).join("\n");
  writeFileSync(
    `${dir}/sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
  writeFileSync(`${dir}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
  for (const [file, to] of Object.entries(legacyPages)) writeFileSync(`${dir}/${file}`, redirectPage(to));
}

export default {
  // Static output only: build/client is published to GitHub Pages as it is.
  ssr: false,
  async prerender({ getStaticPaths }) {
    return [...getStaticPaths(), "/404"];
  },
  async buildEnd({ reactRouterConfig }) {
    const dir = `${reactRouterConfig.buildDirectory}/client`;
    writeStaticExtras(dir);
    // GitHub Pages answers every unknown address with /404.html.
    copyFileSync(`${dir}/404/index.html`, `${dir}/404.html`);
  },
} satisfies Config;
