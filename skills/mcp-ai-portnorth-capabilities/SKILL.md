# PortNorth Capability Search (beta)

Find an MCP server for a task among 100,000+ listed ones. Nearly all are untested; results say so.

Hosted MCP server `https://portnorth.ai/api/v1/mcp?ref=registry`, listed in the official MCP registry as `ai.portnorth/capabilities`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search MCP Servers** (`search.capabilities_search_capabilities.search`): Finds existing MCP servers for a task, among more than 100,000 in the official MCP Registry and a few that companies document themselves. Describe the problem in plain English; you need no tool names. Returns short entries: what each says it does, how to connect and whether it declares credentials (often unknown). Nearly all are untested by us; evidence.state says what our own tests cover for your question (discovered, untested, tested, passed, known_issue, stale). Order is text similarity, not quality. If nothing fits, similar entries may still appear, so read the description and decide yours
