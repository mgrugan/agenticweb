# MVR 19 Patras residences

Seven residences in Patras, Greece, by TPL S.A.: live status, prices and every page in 7 languages.

Hosted MCP server `https://mav19-goldenvisa.com/mcp`, listed in the official MCP registry as `com.mav19-goldenvisa/residences`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Overview of MVR 19** (`tools.residences_get_overview.get`): What MVR 19 is: the building, the seven residences, prices, the Golden Visa route and its conditions, reservations, status and the developer (the site's llms.txt summary, in English).
- **List the seven residences** (`tools.residences_list_residences.get`): The seven residences with floor, area, bedrooms, bathrooms, storage room, outdoor space, price and live status ("Reservations open", "Reserved" or "Sold"). Optional filters.
- **List the pages** (`tools.residences_list_pages.get`): Every page of mav19-goldenvisa.com in one language, with its path, title and description: the residences, the Golden Visa explainer, timeline, Patras, location, gallery, developer, FAQ, guides and legal pages.
- **Search the site** (`tools.residences_search_pages.search`): Full-text search of the pages in one language; returns the best matches with a snippet and path for get_page.
