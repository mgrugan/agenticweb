# retailmediafetch

84M GTINs on gtinfetch. Agentic commerce hub for the media on the shelf. Was A2A Retailmedia.

Hosted MCP server `https://mcp.retailmediafetch.ai/mcp`, listed in the official MCP registry as `ai.retailmediafetch/retailmediafetch`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Makers** (`tools.retailmediafetch_find_makers.search`): Find the brand: makers on the grocery record of one market (node = one of the 20 markets). segment is taken as a lane where it names one (organic, free-from, plant-based, artisan, origin, premium). Read live from the A2A Grocery door.
