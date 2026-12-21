# NY LLC Publication (FileMyPublication)

New York LLC publication: §206 rules, deadlines, county prices, LLC lookup, clerks and notices.

Hosted MCP server `https://filemypublication.com/mcp`, listed in the official MCP registry as `com.filemypublication/ny-llc-publication`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **New York LLC publication requirements** (`search.ny_llc_publication_get_publication_requirements.get`): Explains New York's LLC publication requirement: LLC Law §206 for New York LLCs, §802 for out-of-state (foreign) LLCs registered in New York, and §1203 for PLLCs. Covers the two newspapers, six weeks, the 120-day deadline, the Certificate of Publication and what happens if it is missed.
- **FileMyPublication services and prices** (`search.ny_llc_publication_list_llc_services.get`): FileMyPublication's New York LLC services with their all-in prices: LLC publication, the Albany Switch for New York City LLCs, filing the Certificate of Publication, Certificate of Change, Articles of Dissolution, an Application for Authority for an out-of-state LLC and a certified copy of the Articles of Organization, plus the partner program for formation companies, accountants and law firms.
- **Start an order** (`search.ny_llc_publication_start_order.get`): Returns the link to start an order with FileMyPublication for a service, prefilled with the county and the LLC's DOS ID when given. It never places an order: the person reviews the price and pays on the website.
- **Search FileMyPublication's guides** (`search.ny_llc_publication_search_guides.search`): Finds FileMyPublication's plain-English guides on New York LLC publication by topic, e.g. 'missed deadline', 'affidavit', 'Brooklyn cost', 'foreign LLC', 'single member home address'. Returns titles, summaries and links.
