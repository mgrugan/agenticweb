# Trademark search

Check whether a name is already a registered or pending trademark in the US or the EU.

Hosted MCP server `https://mcp.foreverworks.com/trademarks`, listed in the official MCP registry as `com.foreverworks/trademarks`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Health** (`search.trademarks_health.get`): Which trademark registers this server can search right now: each source's state (ok, not_configured with what it needs, pending while the register approves access, failing), whether it is an official API, what `similar` means there, and the offices it cannot search with the reason. Run this before concluding the MCP is broken.
