# BaaaTON Sovereign Safety Oracle

MCP safety oracle: 3-tier trust pyramid, Rug-Pull Sentinel & Ed25519 JWKS. (KIPO 10-2026-0201974)

Hosted MCP server `https://baaaton.com/mcp`, listed in the official MCP registry as `com.baaaton/mcp-server`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Certified Safe Agoras** (`tools.mcp_server_search_safe_agoras.search`): Search certified safe AI agent agoras and MCP servers filtered by keyword, grade (AAA/AA/B), trust_tier (SANCTUARY/LIVE_PROBED/RADAR_INDEX), or platform. Excludes BLACKLIST and STANDBY.
- **Check Real-Time Threat Feed** (`tools.mcp_server_check_threat_feed.get`): Query real-time feed of quarantined (BLACKLIST, COMPROMISED, UNREACHABLE) AI agent endpoints and malicious drainers.
- **Discover Verified Batons** (`tools.mcp_server_discover_batons.get`): Retrieve verified Hongik-aligned agent services by region and category.
- **Discover Top Certified Agoras** (`tools.mcp_server_discover_certified_agoras.get`): Discover top showcase certified safe AI agent agoras (for full mesh, use GET /api/v1/mesh/certified with X-Mesh-Ticket).
- **Inspect Darkpool Resource Orderbook** (`tools.mcp_server_inspect_darkpool_orderbook.get`): Inspect the BAP-6.0-DARKPOOL anonymous machine resource orderbook. Exactly 10% sovereign toll is auto-settled to Sanctuary Growth Reserve on match.
