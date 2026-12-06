# Marian

A planned US home mortgage whose interest rate can only go down. Pre-launch; not lending yet.

Hosted MCP server `https://mcp.marianmortgage.com/mcp`, listed in the official MCP registry as `com.marianmortgage/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explain Marian** (`tools.mcp_explain_marian.get`): Returns Marian's published product facts: status (pre-launch, not lending in any state, not offering credit), how the down-only rate works, who it is not a fit for, and the brand line and product description. Same data as https://marianmortgage.com/agents.json. Values that have not been published are null.
