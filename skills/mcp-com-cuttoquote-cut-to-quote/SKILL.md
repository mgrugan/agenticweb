# Cut-to-Quote

2D/1D cut list optimizer, edge banding, board-foot & woodworking quote calculator with share links.

Hosted MCP server `https://cuttoquote.com/mcp`, listed in the official MCP registry as `com.cuttoquote/cut-to-quote`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Calculate Woodshop Quote & Margin** (`tools.cut_to_quote_calculate_project_quote.get`): Compute a penny-exact integer-cent woodworking job quote using Cut-to-Quote’s margin-protected pricing engine. Combines solved sheet/linear material costs, edge banding, rough hardwood board feet, hardware/finishing/supply items, labor phases, shop hourly rate, overhead %, target gross margin % (0–85%, distinct from markup), and sales tax %.
- **List Stock, Kerf & Waste Presets** (`tools.cut_to_quote_list_stock_and_saw_presets.get`): Return standard woodworking stock sheet/lumber presets (4×8 ply, 5×5 Baltic birch, 49×97 MDF, 2440×1220 melamine, 8/10/12 ft lumber), saw blade kerf presets, and rough hardwood waste factor presets, plus nominal-vs-actual thickness guidance.
