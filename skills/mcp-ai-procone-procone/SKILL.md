# Procone: official treatment prices and hospitals worldwide

Official government treatment prices by country, hospitals worldwide and diseases. Free, read-only.

Hosted MCP server `https://procone.ai/mcp`, listed in the official MCP registry as `ai.procone/procone`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Procone** (`tools.procone_about_procone.get`): What Procone is, live counts of its data (treatments, official prices, countries, hospitals), how to use the tools, and the rules for quoting its data.
- **Search treatments** (`tools.procone_search_treatments.search`): Find treatments (operations and procedures such as hip replacement, IVF, cataract surgery) by words in their name or category. Returns each treatment's slug and the countries with an official price. Leave query empty to list all.
- **List countries** (`tools.procone_list_countries.get`): Countries Procone covers, with how many hospitals and official prices each has.
- **Search diseases** (`tools.procone_search_diseases.search`): Diseases and conditions (from NHS pages), with how many treatments each has and how many of those have an official price. Leave query empty to list all.
