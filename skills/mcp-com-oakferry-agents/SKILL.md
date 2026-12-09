# Oakferry Agents

Search and compare Oakferry's apps with dated, sourced facts: platforms, prices, ratings, limits.

Hosted MCP server `https://agents.oakferry.com/mcp`, listed in the official MCP registry as `com.oakferry/agents`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`search.agents_search_products.search`): Find products matching a person's constraints. Put hard requirements in the filters (platform, max_price, free, no_subscription, attributes) and the rest in query. Each result says why it matched. Call list_attributes to see filterable keys.
- **Compare products** (`search.agents_compare_products.get`): Comparison tables of products and their alternatives on shared attributes, each row sourced. Pass an id to get one table, or a product id to get every table it appears in, or nothing to list them.
- **List attributes** (`search.agents_list_attributes.get`): Filterable attribute keys, the values products use for each, and how many products set it. Use these keys in search_products attributes.
