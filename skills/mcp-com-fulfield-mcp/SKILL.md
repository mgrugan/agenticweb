# Fulfield

Find fulfillment partners (3PLs and warehouses) by town, state or name in Fulfield's directory.

Hosted MCP server `https://www.fulfield.com/api/mcp`, listed in the official MCP registry as `com.fulfield/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search fulfillment partners** (`search.mcp_search_fulfillment_partners.search`): Search Fulfield's directory for partners (3PLs and warehouses) in a town/city, state/region, or by business name. At least one of city, state, or name is required; country and service only narrow the search. Returns at most 10 matches and never a directory-wide total or complete town list, so results are not a count of the directory. A search that names no place or business returns no partners and a needsPlace sentence for the user.
