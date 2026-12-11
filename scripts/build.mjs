import { mkdir, rm, copyFile } from "node:fs/promises";
import { resolve } from "node:path";

const root = process.cwd();
const output = resolve(root, "dist");
const frontendFiles = [
  "index.html",
  "agnes-video.html",
  "styles.css",
  "app.js",
  "ai-studio.js",
  "agnes-studio.js",
  "video-lab.js"
];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of frontendFiles) {
  await copyFile(resolve(root, file), resolve(output, file));
}

console.log("VIBE AI Creative Studio build complete.");
console.log("Published frontend files:", frontendFiles.join(", "));
console.log("Netlify Functions remain outside dist and are bundled separately.");
