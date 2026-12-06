# Agent Ready Report

Scan any public website and see how ready it is for AI agents and AI search, explained plainly.

Hosted MCP server `https://scan.agenticplug.ai/mcp`, listed in the official MCP registry as `ai.agenticplug/agent-ready-report`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explain an agent-readiness check** (`search.agent_ready_report_explain_check.get`): Explain one agent-readiness check in depth: what it is, why it matters for AI agents and AI search, exactly how the scanner tests it, what counts as a pass, and the official sources. Call with no check_id to list every check.
