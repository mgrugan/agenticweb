# Global FinReg

LEI lookup, entity maps and company filings; register, renew and transfer LEIs with Global FinReg.

Hosted MCP server `https://api2.globalfinreg.com/mcp`, listed in the official MCP registry as `com.globalfinreg/lei`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the labels of the Global FinReg views** (`search.lei_get_ui_labels.get`): For the Global FinReg views only, not for the assistant: returns the views' labels in a language and what the views may offer on this endpoint. It returns no data about the user.
- **Get LEI prices** (`search.lei_get_prices.get`): Returns Global FinReg's LEI prices in every supported currency, excluding VAT: for a new registration and for a renewal, for 1, 3 and 5 years, each as pricePerYear and total for the whole period; and the optional fully assisted service. For the exact total for one LEI, including VAT, use get_registration_quote or get_renewal_quote.
- **Search LEI by company name** (`search.lei_search_lei_by_company_name.search`): Searches the global LEI register by legal entity name. Returns matching entities with their LEI, country and a link to the entity's GlobalFinReg lookup page.
