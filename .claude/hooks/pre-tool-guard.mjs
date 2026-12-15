import fs from "node:fs";
import path from "node:path";

let input = {};
try {
  const raw = fs.readFileSync(0, "utf8").trim();
  if (raw) input = JSON.parse(raw);
} catch {
  // Fail open on unreadable stdin
}

const isAntigravity = Boolean(input.toolCall || input.hookEventName);
const targetPath =
  input.toolCall?.args?.Path ||
  input.toolCall?.args?.TargetFile ||
  input.tool_input?.file_path ||
  input.tool_input?.path ||
  "";
const cmdLine =
  input.toolCall?.args?.CommandLine ||
  input.tool_input?.command ||
  "";

const base = path.basename(String(targetPath)).toLowerCase();
const protectedFile =
  base === ".env" ||
  base.startsWith(".env.") ||
  base === "package-lock.json" ||
  base === "yarn.lock" ||
  base === "pnpm-lock.yaml";

const protectedCmd =
  /(?:>|>>|tee|sed\s+-i|Set-Content|Out-File|Remove-Item|rm\s+)[^\n]*(?:\.env\b|package-lock\.json|yarn\.lock|pnpm-lock\.yaml)/i.test(
    String(cmdLine)
  );

if (protectedFile || protectedCmd) {
  const reason = "Blocked by PreToolUse guard: edits to .env and lock files are prohibited.";
  if (isAntigravity) {
    process.stdout.write(JSON.stringify({ decision: "deny", reason }));
  } else {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: "PreToolUse",
          permissionDecision: "deny",
          permissionDecisionReason: reason,
        },
      })
    );
  }
  process.exit(0);
}

if (isAntigravity) {
  const decision = input.toolCall?.name === "run_command" ? "ask" : "allow";
  process.stdout.write(JSON.stringify({ decision }));
} else {
  process.stdout.write("{}");
}
