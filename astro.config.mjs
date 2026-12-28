import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwind from "@astrojs/tailwind";

export default defineConfig({
  site: "https://sbaek21.github.io",
  integrations: [sitemap(), tailwind()],
  // Keep links to the old site working.
  redirects: {
    "/about": "/",
    "/education": "/#education",
    "/experience": "/work",
    "/research": "/projects",
    "/projects/projects-1": "/projects/locationlocationlocation",
    "/projects/projects-2": "/projects/openspace",
    "/projects/projects-3": "/projects/escape-the-grainger",
    "/projects/projects-4": "/projects/recipe-builder",
    "/projects/projects-5": "/projects/scene-detection",
    "/projects/projects-6": "/projects/book-recommender",
    "/projects/projects-7": "/projects/taskmaster",
  },
});
