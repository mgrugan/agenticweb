# EOR Provider

Neutral comparison of Employer of Record providers: prices, country coverage, entity model.

Hosted MCP server `https://eorprovider.com/mcp`, listed in the official MCP registry as `com.eorprovider/directory`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search EOR providers** (`tools.directory_search_eor_providers.search`): Search and filter Employer of Record (EOR) providers. All filters are optional and combine with AND. Returns one page of providers with published price, country count, entity model, services and the pageUrl to cite, in the order set by the EOR Provider editors (no provider pays for placement or ranking). A null value means the provider does not publish it. Use get_eor_provider with an item's slug for full details.
- **List covered countries** (`tools.directory_list_eor_countries.get`): List the countries at least one provider covers, as ISO 3166-1 alpha-2 code and English name. Use the codes for the countries filter of search_eor_providers.
