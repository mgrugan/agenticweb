# com.goldorigins/agent

Quote the gold reward a GoldOrigins gift card earns for a basket. The card is bought in the app.

Hosted MCP server `https://api.goldorigins.com/api/agent/mcp`, listed in the official MCP registry as `com.goldorigins/agent`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find shops that earn a gold reward** (`tools.agent_list_retailers.get`): Lists the shops for which a GoldOrigins gift card is available, or searches them by name. Returns each shop's id and name. The optional query is matched the way people type shop names, for example asda, sainsburys or m&s.
