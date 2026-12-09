# NeuroParts manufacturing quotes

Find manufacturers, price a 3D part with their own pricing rules and send a quote request.

Hosted MCP server `https://neuroparts.ai/mcp`, listed in the official MCP registry as `ai.neuroparts/quotes`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find manufacturers** (`shopping.quotes_find_manufacturers.search`): Manufacturers on NeuroParts that price parts here, with their processes and materials. Filter by process (e.g. SLS, MJF, FDM, CNC, sheet metal) and material. Call this first, then price the part at one or more of them with price_part.
