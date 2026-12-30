import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { defineConfig, runnerImport, type HtmlTagDescriptor, type Plugin } from "vite";

import { links, notFound, site } from "./src/content.ts";

const meta = (key: "name" | "property", id: string, content: string): HtmlTagDescriptor => ({
  tag: "meta",
  attrs: { [key]: id, content },
});

/** For search engines and AI assistants: which site and which app this is. Only what the page itself says. */
const structuredData = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: site.name, alternateName: site.alternateName, url: `${site.url}/` },
    {
      "@type": "SoftwareApplication",
      name: site.name,
      alternateName: site.alternateName,
      description: site.description,
      url: `${site.url}/`,
      image: `${site.url}/og-image.png`,
      operatingSystem: "ANDROID",
      applicationCategory: "LifestyleApplication",
      downloadUrl: links.download,
    },
  ],
}).replace(/</g, "\\u003c");

const EMPTY_ROOT = '<div id="root"></div>';

const notFoundPage = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${notFound.title}</title>
    <link rel="icon" type="image/png" href="/favicon.png" />
  </head>
  <body style="margin: 0; padding: 20vh 1.25rem; background: #faf9f6; color: #252521; font-family: Georgia, serif">
    <h1 style="font-weight: 500">${notFound.title}</h1>
    <p><a href="/" style="color: #3e5645">${notFound.link}</a></p>
  </body>
</html>
`;

/**
 * Puts the page's head and text into the built HTML, so search engines and AI assistants can read
 * them without running any script, and adds the files they look for.
 */
function readableByCrawlers(): Plugin {
  let building = false;
  return {
    name: "readable-by-crawlers",
    configResolved(config) {
      building = config.command === "build";
    },
    generateBundle() {
      const emit = (fileName: string, source: string) => this.emitFile({ type: "asset", fileName, source });
      // Without this file Cloudflare Pages answers every wrong address with the home page.
      emit("404.html", notFoundPage);
      if (!site.url) return;
      emit("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
      emit(
        "sitemap.xml",
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site.url}/</loc></url>\n</urlset>\n`,
      );
    },
    async transformIndexHtml(html) {
      const image = `${site.url}/og-image.png`;
      const tags: HtmlTagDescriptor[] = [
        { tag: "title", children: site.title },
        meta("name", "description", site.description),
        meta("name", "theme-color", "#3E5645"),
        // Lets Google show a large picture beside the result.
        meta("name", "robots", "max-image-preview:large"),
        ...(site.googleVerification ? [meta("name", "google-site-verification", site.googleVerification)] : []),
        meta("property", "og:type", "website"),
        meta("property", "og:site_name", site.name),
        meta("property", "og:title", site.title),
        meta("property", "og:description", site.description),
        meta("property", "og:image", image),
        meta("property", "og:image:width", "1200"),
        meta("property", "og:image:height", "630"),
        meta("property", "og:image:alt", site.imageAlt),
        meta("name", "twitter:card", "summary_large_image"),
        ...(site.url
          ? [
              meta("property", "og:url", `${site.url}/`),
              { tag: "link", attrs: { rel: "canonical", href: `${site.url}/` } },
              { tag: "script", attrs: { type: "application/ld+json" }, children: structuredData },
            ]
          : []),
        // Only in real builds, so working on the site is never counted as a visit.
        ...(building && site.umamiWebsiteId
          ? [
              {
                tag: "script",
                attrs: { defer: true, src: "https://cloud.umami.is/script.js", "data-website-id": site.umamiWebsiteId },
              },
            ]
          : []),
      ];
      if (building) {
        if (!html.includes(EMPTY_ROOT)) throw new Error(`index.html must contain ${EMPTY_ROOT}`);
        const { module } = await runnerImport<typeof import("./src/App.tsx")>("./src/App.tsx");
        const text = renderToString(createElement(module.default));
        html = html.replace(EMPTY_ROOT, () => `<div id="root">${text}</div>`);
      }
      // At the end of the head: the charset has to come first.
      return { html, tags: tags.map((tag) => ({ ...tag, injectTo: "head" })) };
    },
  };
}

export default defineConfig({ plugins: [react(), tailwindcss(), readableByCrawlers()] });
