import fs from "node:fs";
import path from "node:path";

let input = {};
try {
  const raw = fs.readFileSync(0, "utf8").trim();
  if (raw) input = JSON.parse(raw);
} catch {
  process.stdout.write("{}");
  process.exit(0);
}

const targetPath =
  input.toolCall?.args?.Path ||
  input.toolCall?.args?.TargetFile ||
  input.tool_input?.file_path ||
  input.tool_input?.path ||
  "";

const formattableExts = new Set([".html", ".css", ".js", ".mjs", ".json", ".md"]);
const ext = path.extname(String(targetPath)).toLowerCase();

if (targetPath && formattableExts.has(ext) && fs.existsSync(targetPath)) {
  try {
    const original = fs.readFileSync(targetPath, "utf8");
    const formatted =
      original
        .replace(/\r\n/g, "\n")
        .split("\n")
        .map((line) => line.replace(/[ \t]+$/g, ""))
        .join("\n")
        .replace(/\n*$/, "\n");
    if (formatted !== original) {
      fs.writeFileSync(targetPath, formatted, "utf8");
    }
  } catch {
    // Do not block tool flow if formatting fails
  }
}

process.stdout.write("{}");
