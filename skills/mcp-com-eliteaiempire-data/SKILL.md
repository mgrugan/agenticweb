# Elite AI Empire Data

Company info, product directory and pricing for the Elite AI Empire suite. Read-only.

Hosted MCP server `https://data.eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_company_info** (`shopping.data_get_company_info.get`): Who runs eliteaiempire.com, how to contact them, and how many products are open.
- **list_companies** (`shopping.data_list_companies.get`): Every product in the directory with its group, status and site.
- **list_pricing** (`shopping.data_list_pricing.get`): The rows of the live /pricing page: each open product and where to see its price.
- **get_checkout_link** (`shopping.data_get_checkout_link.get`): A link to buy. The parent sells nothing, so this returns the pricing page, or the named product pricing page.
- **search_site** (`shopping.data_search_site.search`): Keyword search over products and site pages.
