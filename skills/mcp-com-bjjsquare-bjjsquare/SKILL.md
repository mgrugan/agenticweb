# BJJ Square

BJJ and grappling gyms worldwide, plus upcoming competitions. Free, read-only.

Hosted MCP server `https://bjjsquare.com/mcp`, listed in the official MCP registry as `com.bjjsquare/bjjsquare`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List covered places** (`tools.bjjsquare_list_places.get`): Countries covered by BJJ Square with gym counts, or, with a country code, the cities of that country with gym counts (largest 200). Use it to check coverage before find_gyms.
- **Find upcoming BJJ competitions** (`tools.bjjsquare_find_competitions.search`): Upcoming BJJ and grappling competitions from an aggregated public calendar: BJJ Square collects the dates organizers publish on their own public listings (IBJJF, AJP, Smoothcomp, national federations and others). Search by country and date range. Returns at most 10 per call, each with the official organizer page (the source to register and to confirm details), plus the BJJ Square calendar page for the full list.
