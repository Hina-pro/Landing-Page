import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";

let input = {};
try {
  const raw = fs.readFileSync(0, "utf8").trim();
  if (raw) input = JSON.parse(raw);
} catch {
  process.stdout.write("{}");
  process.exit(0);
}

const isAntigravity = input.terminationReason !== undefined || input.continuationActive !== undefined;

if (
  input.continuationActive ||
  input.stop_hook_active ||
  (isAntigravity && input.terminationReason !== "NO_TOOL_CALL")
) {
  process.stdout.write("{}");
  process.exit(0);
}

const root = input.workspacePaths?.[0] || input.cwd || path.resolve(import.meta.dirname, "../..");

try {
  execSync("npm run lint", { cwd: root, stdio: "pipe" });
  execSync("npm run build", { cwd: root, stdio: "pipe" });
  process.stdout.write("{}");
} catch (err) {
  const detail = (err.stderr || err.stdout || err.message || "lint/build failed").toString().trim();
  const reason = `Stop hook lint/build check failed: ${detail}`;
  if (isAntigravity) {
    process.stdout.write(JSON.stringify({ decision: "continue", reason }));
  } else {
    process.stdout.write(JSON.stringify({ decision: "block", reason }));
  }
}
