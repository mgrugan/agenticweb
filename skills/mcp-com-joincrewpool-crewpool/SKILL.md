# CrewPool

Hire UK event, festival and bar crew by chat. Saves a draft job; the hirer confirms by email.

Hosted MCP server `https://joincrewpool.com/mcp`, listed in the official MCP registry as `com.joincrewpool/crewpool`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get pay guidance** (`tools.crewpool_get_pay_guidance.get`): Returns CrewPool's UK event crew pay figures (what hirers offer and crew ask for by role group, for example 'how much do festival bar staff or marquee crew get paid in the UK?'), with the source page.
- **Compare UK event crew hiring costs** (`tools.crewpool_compare_hiring_costs.get`): Compares hiring UK event, festival, and bar crew via CrewPool (free to post, 0% wage cut, direct rebooking) against UK event staffing agencies (30-50% markup), shift apps (Indeed Flex, Shifted, Temper, Gaffr), and Facebook groups, with a worked shift cost total.
- **Search open UK event shifts** (`tools.crewpool_search_open_shifts.search`): For crew looking for work: lists currently open UK event, festival, and bar shifts on CrewPool's live board, filtered by optional role or town/area, with dates, pay, and direct links. Hirers looking for staff use search_crew or draft_job.
- **Search CrewPool** (`tools.crewpool_search.search`): Searches CrewPool's UK event crew hiring guides, pay benchmarks, staffing agency comparisons, and live open shifts (for example 'bar staff Manchester', 'staffing agency alternatives', 'festival pay rates'). Returns ids, titles, and URLs for fetch.
- **Check pre-filled hire link clicks and conversions** (`tools.crewpool_hire_link_stats.get`): Returns privacy-clean, non-PII click and funnel stats for pre-filled /j/<slug> hiring links: human opens per link, rollups by src tag (e.g. Facebook group code), aggregate posted/confirmed job counts, and claim-screen funnel counts.
