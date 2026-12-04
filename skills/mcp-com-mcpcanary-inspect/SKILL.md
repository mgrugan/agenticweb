# MCP Canary

Inspect any remote MCP server: transport, protocol, tools, and side-effect hints. No tool calls.

Hosted MCP server `https://api.mcpcanary.com/mcp`, listed in the official MCP registry as `com.mcpcanary/inspect`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get MCP Canary pricing** (`tools.inspect_get_pricing.get`): MCP Canary plans, monthly prices (in cents), and limits, plus the free trial. The trial needs no payment and starts on the first monitor write.
