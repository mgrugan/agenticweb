# Nursing Home Database

MCP server for US nursing facility search and ownership lookup (NursingHomeDatabase).

Hosted MCP server `https://mcp.nursinghomedatabase.com/mcp`, listed in the official MCP registry as `com.nursinghomedatabase/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search facilities** (`search.mcp_search_facilities.search`): Find certified US skilled nursing facilities near an address or in a city. Filter by ownership type, star rating, abuse flag, high-performing icon, or Special Focus status. Returns ownership, ratings, nurse hours (HPRD), nurse/RN turnover, weighted inspection score, beds, fines, straight-line distance_miles, and map links. distance_miles is straight-line miles, not drive time. An address is geocoded on the server.
- **Search nursing home owners** (`search.mcp_search_owners.search`): Search nursing-home owners by name. Defaults to the latest CMS monthly snapshot; pass filedate from list_file_dates to query a prior month.
- **List snapshot dates** (`search.mcp_list_file_dates.get`): List CMS monthly snapshot dates available in the database (newest first), plus the current filedate and known unpublished months. Use a returned date as filedate on other tools to retrieve a prior month instead of the latest data.
- **List filter values** (`search.mcp_list_distinct_values.get`): List distinct ProviderInfo values and counts for a field. Omit field to see the catalog. ownership returns the ownership labels. city requires state.
- **Check data freshness** (`search.mcp_get_data_freshness.get`): Latest source dataset dates and row counts for the nursing-home files.
