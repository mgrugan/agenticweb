# Company Registry API

Search official company registers and read company profiles by permanent ID.

Hosted MCP server `https://mcp.companyregistryapi.com/mcp`, listed in the official MCP registry as `com.companyregistryapi/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search companies** (`search.mcp_search_companies.search`): Search official company registers by the start of a company name or a business ID, optionally in one address country or registration jurisdiction. Results come in registry name order with no relevance score, each with its permanent id, name and address country (country_code) and, when the register publishes them, status and type; registry identifiers are on the company resource, not here. A next_cursor that is not null means more pages exist. Search for the start of a name, never a description.
- **List covered countries** (`search.mcp_list_countries.get`): List the countries whose company registers this service covers, each with its ISO 3166-1 alpha-2 code and English name. Use it when the user asks which countries are available, or when you need a country's code for address_country in search_companies; a search does not need it first. Returns the whole list by name in one answer, without pages. A listed country's data need not include every company.
