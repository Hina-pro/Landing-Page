import fs from "node:fs";
import path from "node:path";

let input = {};
try {
  const raw = fs.readFileSync(0, "utf8").trim();
  if (raw) input = JSON.parse(raw);
} catch {
  // Fail open on malformed stdin
}

const root = input.workspacePaths?.[0] || input.cwd || path.resolve("..");
const hasIndex = fs.existsSync(path.join(root, "index.html"));

const statusNote = hasIndex
  ? "Workspace rules (AGENTS.md), HTML/CSS skills, and site-quality hooks are active. index.html detected."
  : "Workspace rules (AGENTS.md), HTML/CSS skills, and site-quality hooks are active. No index.html yet.";

process.stdout.write(
  JSON.stringify({
    injectSteps: [
      {
        systemMessage: {
          systemMessage: statusNote,
        },
      },
    ],
  })
);
