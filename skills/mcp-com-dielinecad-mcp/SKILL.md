# DielineCAD MCP Server

Generate exact 1:1 packaging box dielines (ECMA & FEFCO standards) with board caliper.

Hosted MCP server `https://dielinecad.com/mcp`, listed in the official MCP registry as `com.dielinecad/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List All 6 Commercial ECMA & FEFCO Box Styles** (`tools.mcp_list_box_styles.get`): Return all 6 supported packaging box structures (ECMA-A20, ECMA-A21, ECMA-A60, ECMA-E10, FEFCO-0427, FEFCO-0201) with standard codes, min/max millimeter bounds, default dimensions, recommended board stocks, assembly details, and walk-away guidance. Read-only.
- **List 24 E-Commerce Packaging Product Presets** (`tools.mcp_list_product_presets.get`): List all 24 pre-calibrated e-commerce product packaging presets (serums, jar candles, Shopify DTC mailers, coffee bags, TCG decks, vinyl LP mailers, 11oz mugs, FBA Small Standard boxes, etc.), optionally filtered by category. Read-only.
- **Compare 4 Packaging Board Stocks for Any Box Size** (`tools.mcp_compare_board_stocks.get`): Compare 350gsm SBS, 400gsm Heavy SBS, 1.5mm E-Flute, and 3.0mm B-Flute corrugated board for a given internal box size: caliper growth, outer envelope, unit weight, max safe load, print method, Amazon FBA tier impact, and walk-away warnings. Read-only.
- **DielineCAD Overview & Reference Guides** (`tools.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for DielineCAD (dielinecad.com). Read-only.
