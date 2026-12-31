import { copyFileSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

// Keep the deployment independent of docs, tooling and local configuration.
const root = ".build/portfolio";
rmSync(root, { recursive: true, force: true });
mkdirSync(join(root, "assets"), { recursive: true });
for (const file of [
  "index.html",
  "study.js",
  "style.css",
  "assets/signal.png",
  "assets/ritmia.png",
  "assets/acordia.png",
]) {
  copyFileSync(file, join(root, file));
}
