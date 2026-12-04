# Postbye

Cancel subscriptions: real cancellation letters & addresses for 10,000+ companies.

Hosted MCP server `https://postbye.com/mcp`, listed in the official MCP registry as `com.postbye/postbye`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search cancellation guides** (`tools.postbye_search_companies.search`): Find companies by name (for example "netflix" or "planet fitness") among the subscriptions and memberships Postbye has a cancellation guide for. Returns each match's slug, category, how the company takes cancellations and the guide URL. Use the slug with get_cancellation_guide.
- **List guide categories** (`tools.postbye_list_categories.get`): The category hubs of the cancellation guides (streaming, gyms, phone and internet, insurance and more) with the number of guides in each and the hub URL.
