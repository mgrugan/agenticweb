# Huaqiangbei Map MCP Server

Free read-only Shenzhen Huaqiangbei guide: 10 active markets (+ Mingtong warning), exits, routes.

Hosted MCP server `https://mcp.huaqiangbeimap.com/mcp`, listed in the official MCP registry as `com.huaqiangbeimap/huaqiangbei-map`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Huaqiangbei electronics markets** (`places.huaqiangbei_map_list_markets.get`): List the 10 active Huaqiangbei electronics markets (+ Mingtong warning when category='all') with floors, Amap names, metro exits and guide URLs.
- **Find the right Huaqiangbei building for a product** (`places.huaqiangbei_map_find_market_by_product.search`): Match a product keyword (EN/中文/typos) to the best buildings, floors, guide URLs and cautions; sets fallback_used=true if unmatched.
- **Get Shenzhen Metro exits for Huaqiangbei** (`places.huaqiangbei_map_get_metro_exit.get`): Return metro stations, verified exits (Lines 1, 2, 7 & 11) and tips by building or line. Unverified exits say 'Not confirmed'.
- **Plan a Huaqiangbei walking route** (`places.huaqiangbei_map_plan_sourcing_route.get`): Return a public walking route skeleton with canonical guide URLs for a focus and duration.
