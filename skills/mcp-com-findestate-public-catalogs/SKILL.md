# FindEstate Real Estate

Search, compare and map public property listings. Request a viewing or ask a question.

Hosted MCP server `https://findestate.com/mcp`, listed in the official MCP registry as `com.findestate/public-catalogs`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search FindEstate** (`places.public_catalogs_search_findestate_properties.search`): Find public real-estate offers or new-development project summaries without a catalog ID. Use kind properties for individual offers and kind projects for published project summaries. Only records currently authorized for BOTH GEO and MCP can be discovered; coverage is partial and live. Filters and sorting apply to all currently authorized matches before pagination. totalCount is exact only within this permission scope at asOf; partial coverage is not the whole market. Use strict supported filters; price filters require the original currency and never imply conversion. Rooms, bedrooms, floor an
- **Show FindEstate property map** (`places.public_catalogs_search_findestate_map.search`): Search and show an interactive property map inside ChatGPT. For any request to show results on a map, call this tool directly with all requested filters, locale and limit. It already opens the map UI; do not call render_findestate_properties afterward, because a reference-only render replaces the map and cannot carry its search context. Use this for requests such as new apartments in Vilnius on a map. Supports country, city, property type, sale/rent, original-currency price and area, plus phase=new and developer for individual properties linked to a currently approved new-development project. 
