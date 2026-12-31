import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://blood.njolstad.no",
  trailingSlash: "always",
  integrations: [sitemap()],
});
