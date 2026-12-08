# Wireless Choices Plan Finder

Compare Australian mobile, prepaid, mobile broadband and nbn plans listed on Wireless Choices

Hosted MCP server `https://mcp.wirelesschoices.com.au/mcp`, listed in the official MCP registry as `au.com.wirelesschoices/plan-finder`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Australian telco plans** (`tools.plan_finder_search_plans.search`): Search current Australian mobile, prepaid, mobile broadband and nbn home internet plans from providers listed on Wireless Choices. Filter by price, included data, network, speed tier, contract and features. Results are ordered by lowest ongoing price among matching plans and each one carries the date it was last updated on Wireless Choices. Returns up to 10 plans, each with a link to its detail page, and the total number of matches; the offset parameter returns the next plans among the first 50 matches.
- **List providers on Wireless Choices** (`tools.plan_finder_list_providers.get`): List the telco providers currently listed on Wireless Choices, with the network each one sells access to and how many plans of each type are listed. Each provider is returned with its name and slug.
