# CupsChina procurement

Select PET and PLA cups, match lids and estimate full-carton purchases.

Hosted MCP server `https://mcp.cupschina.com/mcp`, listed in the official MCP registry as `com.cupschina/procurement`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_cups** (`tools.procurement_search_cups.search`): Search by exact SKU, English/Chinese keywords or intersected exact specifications. listedMl is the published capacity. For usable fill use recommend_cup.
- **match_cup_lids** (`tools.procurement_match_cup_lids.get`): Supply sku for listed families, family or lidSku for reverse lookup, rimMm/material/lidType for search, or skus or sizesOz for minimum shared inventory. choices align with input order. Codes are candidates.
- **search_knowledge** (`tools.procurement_search_knowledge.search`): Search original English evidence using English or Chinese key terms. Use specific terms plus filters. kind=document searches PDF titles. Exact SKU facts take precedence over general excerpts.
- **get_manufacturer** (`tools.procurement_get_manufacturer.get`): Get Bioleader Cups company evidence from CupsChina, production, custom printing, quality controls and public reports. Check SKU and destination scope.
- **recommend_cup** (`tools.procurement_recommend_cup.get`): Translate buyer needs into structured filters where possible. q accepts English or Chinese. fillMl is minimum volume before headspaceMl. State if ice and toppings are included. material is required only for a hard constraint. sizesOz requests shared lid planning. Budget is total USD for cups.
