# Taiwan Government Tenders

Taiwan government tenders: open bids by area and budget, deadlines, past awards, suppliers.

Hosted MCP server `https://app-api.cubelv.com/mcp/taiwan-government-tenders`, listed in the official MCP registry as `com.cubelv/taiwan-government-tenders`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find government tenders** (`tools.taiwan_government_te_find_tenders.search`): Finds the Taiwan government tenders a business can still bid for, by county, budget, kind of work, agency, keywords and closing date, with the case number, budget, deadline and government page of each. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-government-tenders/): each call names a method and passes its arguments in args.
- **Find contract awards** (`tools.taiwan_government_te_find_awards.search`): Searches Taiwan government contract awards by keywords, agency and amount, or everything one supplier has won and bid for among larger procurements. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-government-tenders/): each call names a method and passes its arguments in args.
- **Find upcoming tenders** (`tools.taiwan_government_te_find_upcoming_tenders.search`): Lists purchases that Taiwan's government agencies expect to put out to tender in the coming months but have not announced yet. Data comes from CubeLV's Taiwan open data service (https://cubelv.com/en/mcp/taiwan-government-tenders/): each call names a method and passes its arguments in args.
