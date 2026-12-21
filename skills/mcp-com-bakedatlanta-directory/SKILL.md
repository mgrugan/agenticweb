# Baked Atlanta

Search a free directory of Atlanta-area home bakers by product, dietary option, and area. Read-only.

Hosted MCP server `https://bakedatlanta.com/mcp`, listed in the official MCP registry as `com.bakedatlanta/directory`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Atlanta home bakers** (`shopping.directory_search_bakers.search`): Search the Baked Atlanta directory of home bakers in the Atlanta area (ten metro counties). All filters are optional and combine. Returns public listing details and each baker's own links. Use list_filters first to see valid product, dietary, and area values. Results are not ranked by quality.
- **List Baked Atlanta filters** (`shopping.directory_list_filters.get`): List the valid product, dietary, and area values for search_bakers, with how many listed Atlanta-area bakers each area has.
