import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const pages = [
    "index.html",
    "about.html",
    "what-we-do.html",
    "start-with-us.html"
];

export default defineConfig({
    base: "./",
    build: {
        rollupOptions: {
            input: Object.fromEntries(
                pages.map((page) => [page.replace(/\.html$/, ""), resolve(projectRoot, page)])
            )
        }
    }
});
