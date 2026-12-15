# Sultan Home Bakes — Claude Code / Agent Configuration

See [AGENTS.md](./AGENTS.md) for the full project instructions, commands, coding conventions, and Definition of Done.

Quick reference:
- **MCP Servers**: configured in `.mcp.json` (`playwright`, `context7`, `figma`)
- **Sub-agents**: `.claude/agents/` (`copywriter`, `ui-builder`, `qa-reviewer`)
- **Skills**: `.claude/skills/` (`brand-guidelines`, `design-system-and-typography`, `stunning-landing-layout`, `motion-and-microinteractions`, `frontend-qa-and-polish`)
- **Hooks**: `.claude/settings.json` (`PreToolUse`, `PostToolUse`, `Stop`)
- **Validation**: run `npm run lint` and `npm run build` before completion.
