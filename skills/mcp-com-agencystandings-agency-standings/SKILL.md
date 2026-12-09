# Agency Standings

Evidence-based agency rankings for Ecom, Legal, SaaS, Finance and Service, plus a work library.

Hosted MCP server `https://agencystandings.com/mcp`, listed in the official MCP registry as `com.agencystandings/agency-standings`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get started** (`finance.agency_standings_get_started.get`): Start here. Ask whether the user is a brand looking for an agency or an agency that wants to join. Brands use the search tools. Agencies use join_as_agency.
- **Search** (`finance.agency_standings_search.search`): Search agency profiles for a citation. Returns results with id, title, the canonical profile URL, and a text snippet. Use fetch with an id for the full profile.
- **Search agencies** (`finance.agency_standings_search_agencies.search`): Search Agency Standings. Each result includes its industry, services, evidence level, a one-line evidence summary, and profile URL. Agency contact URLs are not included. A plain-language query drops filler words such as agency, firm, best, and top, maps words such as lawyer, Shopify, or software onto an industry, and ranks agencies that match any remaining word. If a location matches nobody, that location is left off and the response includes a note. Ecom and Service use alphabetical bands. Legal, SaaS and Finance expose exact top-three places, then alphabetical bands. Agencies without enough 
- **Search work** (`finance.agency_standings_search_work.search`): Returns credited examples of agency work, including the client link, image, agency, source, and contact link, plus dateShipped and featuredIn when the library has them.
- **List industries and services** (`finance.agency_standings_list_industries_and_services.get`): List industries and service types. Ecom, Legal, SaaS, Finance, and Service are ranked. An agency without enough evidence stays unranked and has no rank number.
- **Get methodology** (`finance.agency_standings_get_methodology.get`): Explain how Agency Standings publishes ranks. Rank numbers are included. A numeric score is not.
