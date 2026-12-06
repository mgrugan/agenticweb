# criba: who is calling your MCP server

Identify who calls your MCP server or A2A agent: declared identity vs observed behaviour.

Hosted MCP server `https://criba.cribalo.com/mcp`, listed in the official MCP registry as `com.cribalo/criba`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List known bots** (`tools.criba_list_known_bots.get`): List criba's catalog of known agent-ecosystem bots, optionally filtered by category or protocol. Each entry has its id, name, category, URL, matching rules and what it was seen doing. Catalog 2026-11-11, CC-BY-NC-4.0 (non-commercial use with attribution).
