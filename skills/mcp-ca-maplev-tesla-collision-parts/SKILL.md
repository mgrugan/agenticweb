# MapleV Tesla Collision Parts

Tesla Model 3 and Model Y collision parts by OE number. CAD prices, ships Canada-wide, read-only.

Hosted MCP server `https://maplev.ca/mcp`, listed in the official MCP registry as `ca.maplev/tesla-collision-parts`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search parts** (`tools.tesla_collision_part_search_parts.search`): Search MapleV's Tesla Model 3 / Model Y collision parts catalog by keyword, OE part number, vehicle model, or category. Returns matching parts with names, OE numbers, grade, category, and CAD list price.
- **List catalog categories** (`tools.tesla_collision_part_list_categories.get`): List all part categories in the MapleV Tesla collision catalog with the number of SKUs in each.
- **Get delivery options for a city** (`tools.tesla_collision_part_get_delivery_options.get`): Given a delivery city anywhere in Canada (province recommended), return MapleV's delivery options with ETA, cut-off time and CAD fee. Inside the local delivery area (Metro Vancouver and the Fraser Valley, BC): same-day and next-day delivery, plus 2-hour rush in the metro core. Everywhere else in Canada: ground courier with the typical transit time for the destination province, freight quoted at checkout. Answers questions like 'can MapleV get this part to my shop in Abbotsford today?' or 'how long does shipping to Calgary take?'. Fees are customer-facing CAD; local delivery is free on orders a
