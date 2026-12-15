import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const distDir = path.join(root, "dist");

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

const itemsToCopy = ["index.html", "css", "js", "assets"];
let copiedFiles = 0;

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      copyRecursive(path.join(src, entry), path.join(dest, entry));
    }
  } else {
    fs.copyFileSync(src, dest);
    copiedFiles += 1;
  }
}

for (const item of itemsToCopy) {
  const srcPath = path.join(root, item);
  if (!fs.existsSync(srcPath)) {
    console.error(`Build failed: missing required "${item}".`);
    process.exit(1);
  }
  copyRecursive(srcPath, path.join(distDir, item));
}

console.log(`Build succeeded: packaged ${copiedFiles} static file(s) into dist/.`);
