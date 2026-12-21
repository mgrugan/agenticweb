# China Marketing AI Intelligence MCP

China retail, imports, research, travel. 12 free tools and 15 paid tools at 0.05–0.25 USDC on Base.

Hosted MCP server `https://api.chinamarketing.ai/mcp`, listed in the official MCP registry as `ai.chinamarketing/intelligence`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find flight months** (`travel.intelligence_list_available_flight_months.get`): Free. List flight months, newest first. Omit both cities for dataset coverage or supply both to find scheduled flights on one route.
- **Find spending countries** (`travel.intelligence_list_available_spending_coun.get`): Free. List countries with card spending records for a month. Omit month for the latest dataset month. Check summary availability before paying.
- **Find spending months** (`travel.intelligence_list_available_spending_mont.get`): Free. List months with card spending records, newest first. Omit country for dataset coverage. A listed month may lack a usable spending summary.
- **Browse China Marketing Brief issues** (`travel.intelligence_list_published_briefs.get`): Free. Browse published issues, newest first. Use has_more for pagination and issue_date with list_brief_headlines.
- **list_china_categories** (`travel.intelligence_list_china_categories.get`): Free. Inspect coverage, units, release dates and two cited examples before choosing a product.
