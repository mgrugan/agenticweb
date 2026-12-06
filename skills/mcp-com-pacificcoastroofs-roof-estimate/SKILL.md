# Pacific Coast Roofs Estimate

Budget roof estimates for California homeowners.

Hosted MCP server `https://www.pacificcoastroofs.com/mcp`, listed in the official MCP registry as `com.pacificcoastroofs/roof-estimate`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List roof materials** (`tools.roof_estimate_list_materials.get`): List replacement materials, the deck question, repair problem choices, default financing, inspection rules, and the consent text the homeowner must hear before a price or a repair request. Does not price a roof and does not save a lead.
- **List inspection time windows** (`tools.roof_estimate_list_inspection_slots.get`): List the preferred inspection windows the website offers: tomorrow through 21 days, closed Sundays, weekday and Saturday hours. These are requested times, not a live calendar of open appointments. Pacific Coast Roofs confirms by phone or text. Does not save a lead.
