import { mkdir, copyFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const target = path.join(root, "public", "vendor");

const files = [
  ["scramjet/dist/scramjet.js", "scramjet/scramjet.js"],
  ["scramjet/dist/scramjet.wasm", "scramjet/scramjet.wasm"],
  ["scramjet-controller/dist/controller.api.js", "controller/controller.api.js"],
  ["scramjet-controller/dist/controller.inject.js", "controller/controller.inject.js"],
  ["scramjet-controller/dist/controller.sw.js", "controller/controller.sw.js"],
  ["scramjet-utils/dist/scramjet-utils.js", "utils/scramjet-utils.js"],
  ["libcurl-transport/dist/index.mjs", "libcurl/index.mjs"]
];

for (const [source, relativeTarget] of files) {
  const sourcePath = path.join(root, "node_modules", "@mercuryworkshop", source);
  const targetPath = path.join(target, relativeTarget);
  await mkdir(path.dirname(targetPath), { recursive: true });
  await copyFile(sourcePath, targetPath);
}

console.log(`Prepared ${files.length} Scramjet runtime assets in public/vendor.`);
