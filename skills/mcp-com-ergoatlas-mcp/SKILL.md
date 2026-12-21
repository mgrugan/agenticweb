# ErgoAtlas MCP Server

1:1 BIFMA G1-2013 & ISO 9241-5 ergonomic desk and chair height calculator cross-checked against 22.

Hosted MCP server `https://ergoatlas.com/mcp`, listed in the official MCP registry as `com.ergoatlas/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List & Filter 36 Calibrated Ergonomic Chairs and Standing Desks** (`tools.mcp_list_ergonomic_gear.get`): Filter ErgoAtlas's 36 verified ergonomic hardware models (22 chairs + 14 standing desks) by category, brand, maximum USD price, BIFMA G1 compliance, or exact 2D height × weight mechanical fit.
- **Compare Two Ergonomic Chairs or Standing Desks Head-to-Head** (`tools.mcp_compare_ergonomic_models.get`): Compare any two of the 36 ErgoAtlas models (or look up one of 18 curated comparisons) side-by-side on millimeter travel bounds, pricing across US/EU/JP, warranty, load capacity, editorial verdict, and walk-away cutoffs.
- **ErgoAtlas Overview & Reference Guides** (`tools.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for ErgoAtlas (ergoatlas.com). Read-only.
