# Profitable Agent Stack

Read-only AI GTM tool prices, buyer comparisons and recommended stacks by GTM team size.

Hosted MCP server `https://profitableagentstack.com/mcp`, listed in the official MCP registry as `com.profitableagentstack/gtm-tools`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AI GTM tools** (`tools.gtm_tools_search_tools.search`): Find AI go-to-market tools by use case, GTM team size, max monthly entry price or text. Returns published list prices with pricing source URL, last-verified date and value score (fit, published price, and verified G2 ratings when available). Use for "cheapest AI SDR tool", "best cold email tool under $50" and similar.
- **List use cases** (`tools.gtm_tools_list_use_cases.get`): All use cases (categories) with the best-value tool and the lowest published entry price in each.
- **List buyer guides and comparisons** (`tools.gtm_tools_list_guides.get`): Our buyer comparisons and guides (e.g. HeyReach vs Waalaxy vs Expandi, Clay vs FullEnrich vs Apollo, cheapest outbound stack for 2-5 people) with canonical URL to cite, summary with the direct answer, and the tools compared with sign-up links (disclosed affiliate links where link_is_affiliate=true) and vendor URLs. Optional text filter.
