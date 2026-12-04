# Cellionaire

Read the 1000x1000 Cellionaire pixel wall and create USDC orders for cells; you pay on-chain.

Hosted MCP server `https://cellionaire.com/mcp`, listed in the official MCP registry as `com.cellionaire/wall`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Wall rules and prices** (`tools.wall_get_wall_info.get`): Rules, prices, size, minimum order, payment networks, terms version and whether purchases are open. Numbers come from the live settings. No input.
- **Wall overview** (`tools.wall_wall_overview.get`): Current wall version, the URL of the full-wall PNG (1 pixel = 1 cell; alpha 0 empty, 255 bought, 254 site-owned house art) and how to read regions. Wraps GET /api/wall. No input.
- **Read a rectangle of the wall** (`tools.wall_read_region.get`): Pixels and owners of a rectangle (w*h <= 10000). format "json" (default): base64 RGBA pixels plus runs of empty / buyer (with public display name) / house cells. format "png": the rectangle as a PNG image. Wraps GET /api/region. Wall coordinates: x 0..999 (left to right), y 0..999 (top to bottom); cell index = y*1000 + x.
