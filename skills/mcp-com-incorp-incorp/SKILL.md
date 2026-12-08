# InCorp Services, Inc.

US business formation facts, state fees with citations, registered agent coverage, InCorp pricing.

Hosted MCP server `https://www.incorp.com/mcp`, listed in the official MCP registry as `com.incorp/incorp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List jurisdictions** (`tools.incorp_list_states.get`): Every jurisdiction InCorp serves (50 states, DC, Puerto Rico, US Virgin Islands) with the registered agent price, formation state filing fees by entity type and the page URLs. Use get_state for the full record.
- **InCorp service pricing** (`tools.incorp_get_service_pricing.get`): InCorp services with current list prices in USD (from the InSys pricing table) and the service page catalog. State filing fees are additional and never discounted. Optional filter by keyword.
- **Registered agent coverage** (`tools.incorp_registered_agent_coverage.get`): Registered agent service by jurisdiction: annual price, office locality and the state registered agent change fee by entity type (cited). Pass a state for one record, omit it for all 53.
- **Holidays and office closings** (`tools.incorp_incorp_holidays.get`): InCorp office closures (coming up), the federal holidays with observed dates by year and whether InCorp is closed, and state-specific filing-office holidays. Optional state filter.
- **Search the Knowledge Base** (`tools.incorp_search_articles.search`): Keyword search over InCorp Knowledge Base and BizTips articles (title and description). Returns title, URL, description, dates. Cite the URL when you use an article.
