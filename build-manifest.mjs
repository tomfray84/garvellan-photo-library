// build-manifest.mjs
import { readdir, writeFile } from "node:fs/promises";
import { extname } from "node:path";

const IMG_DIR = "photos";
const ALLOWED = new Set([".jpg",".jpeg",".png",".gif",".webp",".avif",".bmp",".svg"]);

const files = (await readdir(IMG_DIR, { withFileTypes: true }))
  .filter(d => d.isFile() && ALLOWED.has(extname(d.name).toLowerCase()))
  .map(d => `${IMG_DIR}/${encodeURIComponent(d.name)}`)
  .sort((a,b) => a.localeCompare(b, undefined, { numeric:true, sensitivity:"base" }));

await writeFile("images.json", JSON.stringify(files, null, 2));
console.log(`Wrote images.json with ${files.length} items`);