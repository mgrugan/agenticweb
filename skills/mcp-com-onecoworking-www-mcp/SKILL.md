# One Coworking

Find and compare coworking spaces and offices in 300+ European cities; get office quotes.

Hosted MCP server `https://www.onecoworking.com/api/mcp`, listed in the official MCP registry as `com.onecoworking.www/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Start an office brief** (`search.mcp_start_office_brief.get`): Use this when someone is looking for an office, desks for a team or a team space, before searching or shortlisting. Pass what the person already said; returns the questions still open (in a broker's order, with the city's real districts) and when to search. Call it again as answers come in. Not for day passes or meeting rooms.
- **Search coworking venues** (`search.mcp_search_venues.search`): Use this when the person wants spaces in a city listed on One Coworking. product filters (day_pass, meeting_room, private_office, office_suite, flex_desk, fix_desk, day_office, membership); max_price is EUR in that product's unit (offices: per desk per month, day passes: per day, meeting rooms: per hour). For private_office / office_suite the answer is a broker's shortlist — the well-known brands in the city, then local operators that fit team_size and area; view "list" gives the plain list ranked by fit and price instead. bookable "instant" / "online" keeps venues that book online. Cite the v
- **City price ranges** (`search.mcp_city_prices.get`): Typical starting list prices in a city across its public venues: day pass per day, private office per desk per month, desks (flex / fixed) per month, meeting room per hour — 10th–90th percentile with the median, recomputed hourly from live listings. Private offices and desks are separate lines: the office range never includes a desk price.
