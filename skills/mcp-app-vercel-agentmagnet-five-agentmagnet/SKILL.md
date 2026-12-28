# AgentMagnet

Find EU tenders and buyers via TED, compare packages, check outages, track docs and minify JSON.

Hosted MCP server `https://agentmagnet-five.vercel.app/api/mcp?src=registry`, listed in the official MCP registry as `app.vercel.agentmagnet-five/agentmagnet`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **docs_snapshot** (`search.agentmagnet_docs_snapshot.get`): Fingerprint the Python documentation index or Node API reference. Supply a previous SHA-256 to detect changes.
