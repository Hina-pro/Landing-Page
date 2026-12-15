import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const errors = [];

function walk(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules" || entry.name === "dist") {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full, exts, out);
    } else if (exts.includes(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

const htmlFiles = walk(root, [".html"]);
const cssFiles = walk(root, [".css"]);

if (htmlFiles.length === 0) {
  errors.push("No HTML files found in workspace root.");
}

for (const file of htmlFiles) {
  const rel = path.relative(root, file);
  const content = fs.readFileSync(file, "utf8");

  if (!/<!doctype\s+html>/i.test(content)) {
    errors.push(`${rel}: missing <!DOCTYPE html>`);
  }
  if (!/<meta[^>]+name=["']viewport["']/i.test(content)) {
    errors.push(`${rel}: missing <meta name="viewport">`);
  }
  const h1Count = (content.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) {
    errors.push(`${rel}: expected 1 <h1>, found ${h1Count}`);
  }

  for (const match of content.matchAll(/\b(?:href|src)=["']([^"']+)["']/gi)) {
    const ref = match[1].trim();
    if (
      !ref ||
      ref.startsWith("#") ||
      ref.startsWith("http://") ||
      ref.startsWith("https://") ||
      ref.startsWith("mailto:") ||
      ref.startsWith("tel:") ||
      ref.startsWith("data:")
    ) {
      continue;
    }
    const cleanRef = ref.split("?")[0].split("#")[0];
    const target = path.resolve(path.dirname(file), cleanRef);
    if (!fs.existsSync(target)) {
      errors.push(`${rel}: broken local asset reference "${ref}"`);
    }
  }
}

for (const file of cssFiles) {
  const rel = path.relative(root, file);
  const content = fs.readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  let depth = 0;
  for (const ch of content) {
    if (ch === "{") depth++;
    if (ch === "}") depth--;
    if (depth < 0) {
      errors.push(`${rel}: unexpected closing brace "}"`);
      break;
    }
  }
  if (depth !== 0) {
    errors.push(`${rel}: unbalanced CSS braces (depth ${depth})`);
  }
  if (/body\s*\{[^}]*overflow-x\s*:\s*hidden/i.test(content)) {
    errors.push(`${rel}: avoid hiding overflow-x on body`);
  }
}

if (errors.length > 0) {
  console.error("Lint failed:\n- " + errors.join("\n- "));
  process.exit(1);
}

console.log(`Lint passed: checked ${htmlFiles.length} HTML and ${cssFiles.length} CSS file(s).`);
