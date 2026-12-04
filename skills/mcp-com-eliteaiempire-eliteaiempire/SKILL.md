# eliteaiempire

eliteaiempire: read product facts, pricing and checkout links. Read-only, no sign-up.

Hosted MCP server `https://eliteaiempire.com/mcp`, listed in the official MCP registry as `com.eliteaiempire/eliteaiempire`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_company_info** (`shopping.eliteaiempire_get_company_info.get`): Who runs eliteaiempire.com, how to contact them, and how many products are open.
- **list_companies** (`shopping.eliteaiempire_list_companies.get`): Every product in the directory with its group, status and site.
- **list_pricing** (`shopping.eliteaiempire_list_pricing.get`): The rows of the live /pricing page: each open product and where to see its price.
- **get_checkout_link** (`shopping.eliteaiempire_get_checkout_link.get`): A link to buy. The parent sells nothing, so this returns the pricing page, or the named product pricing page.
- **search_site** (`shopping.eliteaiempire_search_site.search`): Keyword search over products and site pages.
