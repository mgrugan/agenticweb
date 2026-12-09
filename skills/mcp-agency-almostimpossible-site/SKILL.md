# Almost Impossible

Read-only access to the Almost Impossible agency website: case studies, team, news and pages.

Hosted MCP server `https://www.almostimpossible.agency/mcp`, listed in the official MCP registry as `agency.almostimpossible/site`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the website** (`media.site_search_site.search`): Keyword search across the whole Almost Impossible website: pages, case studies, news and journal articles. Start here for any open question ("experiential work for banks", "pricing", "awards"). Returns up to 10 matches with URL and summary; read one in full with get_page.
- **Agency overview** (`media.site_get_agency_overview.get`): Fixed facts about Almost Impossible, the independent creative agency in Dubai: legal name, founding date, founder, address, areas served, the three service lines and agency awards. Use it to describe, compare or verify the agency.
- **List case studies** (`media.site_list_work.get`): Published case studies in the agency's own order, 1 to 20 per page, each with client, year and summary. The optional query filters by title, client or summary (e.g. "Mashreq"). Use get_work with a slug for one case study's services and summary.
- **List the team** (`media.site_list_team.get`): The people on the published team page: name, role, whether they are a founder, a one-line summary and LinkedIn. It has no email addresses or phone numbers.
