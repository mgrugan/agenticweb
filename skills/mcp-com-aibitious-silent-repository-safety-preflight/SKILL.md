# Silent Door Repository Handoff Planner

Choose files for an agent handoff using filename decisions. No file contents or credentials.

Hosted MCP server `https://silent.aibitious.com/mcp`, listed in the official MCP registry as `com.aibitious.silent/repository-safety-preflight`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_handoff_instructions** (`tools.repository_safety_pr_get_handoff_instructions.get`): Start here with {} when no file list is ready. Get a verified local handoff, Deep Agents review or public GitHub Actions setup guide. No files are read.
