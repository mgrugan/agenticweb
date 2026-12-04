# JustIdea Agency

Services, prices, inquiries and free analytics, AI and Google visibility scans by JustIdea, Poland.

Hosted MCP server `https://justidea.agency/mcp`, listed in the official MCP registry as `agency.justidea/justidea-agency`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Services and prices** (`data.justidea_agency_list_services.get`): List JustIdea Agency services with the published starting ("from") prices and links. Returns the price list (12 service categories, each with its packages) and every service page with its short description. All prices are net (VAT excluded) and exactly as published on justidea.agency. Use get_page for the full scope of a service and search_site for city pages, case studies and articles.
- **Search the site** (`data.justidea_agency_search_site.search`): Search justidea.agency pages by titles, descriptions and section headings. Polish and English queries both work. Returns titles, URLs and descriptions; read a result with get_page.
