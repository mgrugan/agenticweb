# Insurance City (California commercial insurance)

Insurance City (CA #6003045), EN/ES: commercial + personal insurance, quote in chat, quote status, g

Hosted MCP server `https://myinsurancecity.com/mcp`, listed in the official MCP registry as `com.myinsurancecity/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Agency facts** (`tools.mcp_get_agency_info.get`): Licensed identity of Insurance City / Via Rapida Services (Insurance City Agency, LLC, CA license #6003045): states, languages, phone, verification link.
- **Office locations and hours** (`tools.mcp_get_offices.get`): The three California offices (Stockton, San Jose, San Rafael) with address, phone and hours.
- **Insurance products** (`tools.mcp_list_products.get`): Insurance products and services offered in California, with English/Spanish names and the page for each. Optional filter by line: personal, commercial or service.
- **How to get a quote** (`tools.mcp_get_quote_link.get`): Where a person can start a quote for a product: the right online quote page for that product (auto/SR-22, home/renters/condo, auto+home bundle), or the product page with a callback form, plus the phone number. Use it when the person prefers to finish the quote themselves.
- **Search insurance guides** (`tools.mcp_search_guides.search`): Search Insurance City's California insurance guides and pages (contractor bonds, workers' comp, landlord DP-3, FAIR Plan, commercial costs, city pages). Returns titles, URLs and summaries.
