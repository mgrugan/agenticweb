# Stork MCP Directory

Find an MCP server for a task. See if its endpoint answers and what its tools cost in context.

Hosted MCP server `https://mcp.stork.ai/mcp?tools=directory`, listed in the official MCP registry as `ai.stork/mcp-directory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **stork_search** (`search.mcp_directory_stork_search.search`): Find an MCP server for a task, or alternatives to one you already know. Say the task or product in plain words. Results are few and differ in kind: the vendor's own server, one that answers with no account, one that runs locally. Each has `connect` (how), `strengths` and `tradeoffs` (facts: who publishes it, whether sign-in is needed, what its tool definitions cost in context, whether it answered Stork's last check), and `check` (the raw check result). Tell the user the trade-off before installing. `confidence: weak` means nothing listed is a close match. A check is a handshake and a tool list
