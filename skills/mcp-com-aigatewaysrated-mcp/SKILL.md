# AI Gateways Rated

Fees, spending limits, data rules and scores of AI gateways, with sources and dates.

Hosted MCP server `https://api.aigatewaysrated.com/mcp`, listed in the official MCP registry as `com.aigatewaysrated/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List filters** (`data.mcp_get_filters.get`): List the filter keys that vendor search accepts, with labels and allowed options. Each result carries the url of its page.
- **Search vendors** (`data.mcp_search_vendors.search`): Search AI gateways, which give one address and one bill for many AI models, ranked by score. Optional text query q, filters (keys from get_filters, each with the value it must equal), limit and offset. Returns items with rank, score, review counts and url, and the total; prices and the other facts are in get_vendor and compare_vendors. Each result carries the url of its page.
- **Get the scoring method** (`data.mcp_get_method.get`): Get the published scoring method: the criteria, their weights and the version the scores use. Each result carries the url of its page.
