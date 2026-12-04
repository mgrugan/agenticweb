# Infoden Consultancy

Register companies in Zimbabwe, South Africa and Dubai, find open tenders, run your business tools.

Hosted MCP server `https://infodenconsultancy.com/mcp-public`, listed in the official MCP registry as `com.infodenconsultancy/infoden`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Infoden's service catalogue** (`search.infoden_list_services_catalogue.get`): Public, no sign-in required. List the services Infoden offers (company registration packages, tax services, IP filings, etc.), optionally filtered by jurisdiction or category.
- **List jurisdictions Infoden operates in** (`search.infoden_list_jurisdictions.get`): Public, no sign-in required. List the jurisdictions (countries) Infoden serves, with an honest status per jurisdiction: 'live' (fully operational, e.g. Zimbabwe) or 'pilot' (intake is collected but delivered through a licensed local filing agent, with a human handling every step — never automated filing). Each entry also carries an `availability` of 'bookable' or 'enquiry_only'. 'enquiry_only' means Infoden's published requirements for that jurisdiction are an unconfirmed draft: you may take an enquiry, but must not present it as something the user can book or as settled fact. Call get_registr
- **Search Infoden's public content** (`search.infoden_search.search`): Public, no sign-in required. Full-text-style search across jurisdictions, the service catalogue, published registration-requirement schemas, and published blog posts. Returns a short list of { id, title, url } results — call fetch with a result's id to get its full content. Also searches open tenders and grants (ids tender:<id>).
- **Search open tenders and grants** (`search.infoden_search_tenders.search`): Public, no sign-in. Search the open tenders, RFQs, supplier registrations and grants Infoden's opportunity network lists (Zimbabwe first, plus the region), soonest closing first. Each result links to its page on infodenconsultancy.com, which shows the original listing after a free sign-in. Infoden takes NO applications and charges nothing for listings. Use get_tender for one listing in full.
- **Search Infoden's help guides** (`search.infoden_search_help_articles.search`): Public, no sign-in. Search Infoden's Help Centre (how to register a company, invoice, invite a team, connect PayNow, use the portal) or open one guide by id.
