# CNCPartQuote MCP Server

Estimate CNC machining unit cost, part mass, setup amortization, and MOQ price breaks across 8.

Hosted MCP server `https://cncpartquote.com/mcp`, listed in the official MCP registry as `com.cncpartquote/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **estimate_cnc_part_cost** (`shopping.mcp_estimate_cnc_part_cost.get`): Estimate CNC part weight (g), unit price (USD/pc), setup amortization, 1–5,000 pcs MOQ price breaks, and DDP lead time.
- **lookup_cnc_material_spec** (`shopping.mcp_lookup_cnc_material_spec.search`): Retrieve machinability index, density (g/cm³), tensile/yield strength (MPa), cost multiplier, and alloy switch advice for CNC materials.
- **lookup_iso2768_tolerance** (`shopping.mcp_lookup_iso2768_tolerance.search`): Look up ISO 2768-1 linear tolerance bands (fine, medium, coarse) and empirical CNC machining tolerance cost multipliers.
- **CNCPartQuote Overview & Reference Guides** (`shopping.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for CNCPartQuote (cncpartquote.com). Read-only.
