# Apple Mac Man

Identify Apple models by public code, find model numbers and compare UK repair costs.

Hosted MCP server `https://applemacman-mcp.vercel.app/mcp`, listed in the official MCP registry as `app.vercel.applemacman-mcp/apple-mac-man`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **find_model_number** (`search.apple_mac_man_find_model_number.search`): Explain where to find a public model number without sharing a serial.
- **compare_repair_costs** (`search.apple_mac_man_compare_repair_costs.get`): Compare user supplied upfront quotes in GBP pence including labour and setup. Not a valuation.
