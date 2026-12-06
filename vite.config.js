import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const pages = [
    "index.html",
    "about.html",
    "machines.html",
    "programs.html",
    "testimonials.html",
    "contact.html"
];

export default defineConfig({
    build: {
        rollupOptions: {
            input: Object.fromEntries(
                pages.map((page) => [page.replace(/\.html$/, ""), resolve(projectRoot, page)])
            )
        }
    }
});
