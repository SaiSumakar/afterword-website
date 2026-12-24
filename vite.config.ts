import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type HtmlTagDescriptor, type Plugin } from "vite";

import { site } from "./src/content.ts";

const meta = (key: "name" | "property", id: string, content: string): HtmlTagDescriptor => ({
  tag: "meta",
  attrs: { [key]: id, content },
});

/** Fills the page head from src/content.ts, so crawlers see it without running any script. */
function headFromContent(): Plugin {
  let building = false;
  return {
    name: "head-from-content",
    configResolved(config) {
      building = config.command === "build";
    },
    transformIndexHtml() {
      const image = `${site.url}/og-image.png`;
      const tags: HtmlTagDescriptor[] = [
        { tag: "title", children: site.title },
        meta("name", "description", site.description),
        meta("name", "theme-color", "#3E5645"),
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
          ? [meta("property", "og:url", `${site.url}/`), { tag: "link", attrs: { rel: "canonical", href: `${site.url}/` } }]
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
      // At the end of the head: the charset has to come first.
      return tags.map((tag) => ({ ...tag, injectTo: "head" }));
    },
  };
}

export default defineConfig({ plugins: [react(), tailwindcss(), headFromContent()] });
