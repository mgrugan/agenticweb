# ClixRx

Compare discount prices for supported medications. Not insurance.

Hosted MCP server `https://mcp.clixrx.com/mcp`, listed in the official MCP registry as `com.clixrx/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **MCP server health** (`tools.mcp_mcp_health.get`): Returns upstream service status, tool count, per-tool latency and uptime; useful for diagnosing an upstream error. Not insurance.
