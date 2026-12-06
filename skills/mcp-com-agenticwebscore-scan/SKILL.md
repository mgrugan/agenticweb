# AgenticWebScore

Scan a public website for AI agent readiness: 60 checks, a score, and the evidence for each.

Hosted MCP server `https://agenticwebscore.com/mcp`, listed in the official MCP registry as `com.agenticwebscore/scan`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the checks** (`tools.scan_list_checks.get`): List the 60 checks of rubric v0.9.1 across 5 dimensions, each with its kind, module, dimension, and rationale. A scored check also has a part, a tier and a weight. An unscored check earns 0 points.
