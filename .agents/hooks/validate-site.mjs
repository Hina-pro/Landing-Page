import fs from "node:fs";
import path from "node:path";

function readStdinJson() {
  try {
    const raw = fs.readFileSync(0, "utf8").trim();
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function collectFiles(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      collectFiles(full, exts, out);
    } else if (exts.includes(path.extname(entry.name).toLowerCase())) {
      out.push(full);
    }
  }
  return out;
}

function checkBalancedBraces(css) {
  const stripped = css.replace(/\/\*[\s\S]*?\*\//g, "");
  let depth = 0;
  for (const ch of stripped) {
    if (ch === "{") depth++;
    if (ch === "}") depth--;
    if (depth < 0) return false;
  }
  return depth === 0;
}

const input = readStdinJson();

// Only validate on normal completion and never re-trigger if already continuing.
if (input.terminationReason !== "NO_TOOL_CALL" || input.continuationActive) {
  process.stdout.write("{}");
  process.exit(0);
}

const root = input.workspacePaths?.[0] || input.cwd || path.resolve("..");
const htmlFiles = collectFiles(root, [".html"]);
const cssFiles = collectFiles(root, [".css"]);

if (htmlFiles.length === 0) {
  process.stdout.write("{}");
  process.exit(0);
}

const issues = [];

for (const file of htmlFiles) {
  const rel = path.relative(root, file);
  const content = fs.readFileSync(file, "utf8");

  if (!/<!doctype\s+html>/i.test(content)) {
    issues.push(`${rel}: missing <!DOCTYPE html>`);
  }
  if (!/<meta[^>]+name=["']viewport["']/i.test(content)) {
    issues.push(`${rel}: missing <meta name="viewport">`);
  }

  const h1Count = (content.match(/<h1\b/gi) || []).length;
  if (h1Count !== 1) {
    issues.push(`${rel}: expected exactly 1 <h1>, found ${h1Count}`);
  }

  // Verify local href/src references resolve on disk
  const attrRegex = /\b(?:href|src)=["']([^"']+)["']/gi;
  for (const match of content.matchAll(attrRegex)) {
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
      issues.push(`${rel}: broken local asset reference "${ref}"`);
    }
  }
}

for (const file of cssFiles) {
  const rel = path.relative(root, file);
  const content = fs.readFileSync(file, "utf8");
  if (!checkBalancedBraces(content)) {
    issues.push(`${rel}: unbalanced CSS braces`);
  }
  if (/body\s*\{[^}]*overflow-x\s*:\s*hidden/i.test(content)) {
    issues.push(`${rel}: avoid hiding overflow-x on body; fix the overflowing element`);
  }
}

if (issues.length > 0) {
  process.stdout.write(
    JSON.stringify({
      decision: "continue",
      reason: `HTML/CSS hook check found ${issues.length} issue(s): ${issues.slice(0, 5).join("; ")}`,
    })
  );
} else {
  process.stdout.write("{}");
}
