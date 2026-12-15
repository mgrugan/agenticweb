# ZPLYS

Live Indian sports data: tournaments, scores, auctions, academies, coaches, courts, leaderboards.

Hosted MCP server `https://mcp.zplys.ai/mcp`, listed in the official MCP registry as `ai.zplys/zplys`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search tournaments** (`data.zplys_search_tournaments.search`): Search sports tournaments listed on ZPLYS (mostly India) by sport, city or location, date range and status. Returns name, place, dates, status and a zplys.ai link. Use get_tournament for categories and entry fees.
- **Live player auctions** (`data.zplys_list_live_auctions.get`): Player auctions currently running on ZPLYS for public tournaments, with players sold so far and a link to watch.
- **Search academies** (`data.zplys_search_academies.search`): Search sports academies and clubs on ZPLYS by sport, city or location and minimum rating.
- **Search coaches** (`data.zplys_search_coaches.search`): Search sports coaches in India with a public ZPLYS profile, e.g. a badminton, cricket, tennis or table tennis coach for a child or an adult in Jaipur, Delhi, Mumbai, Bengaluru or Hyderabad, by sport, city or location and skill level. Returns name, headline, city, sports and profile links only; no contact details.
- **Search bookable courts** (`data.zplys_search_courts.search`): Search venues on ZPLYS that take Pay & Play court bookings, by sport, city or location. Prices are "from" values; use get_court_availability for open slots on a date.
- **About ZPLYS** (`data.zplys_zplys_platform_info.get`): What ZPLYS (zplys.ai), an Indian sports platform and app, offers for organisers: tournament software (registration, draws, live scoring), a player auction app for local cricket and other leagues, academy management (fees, attendance, batches) and venue court booking; with current platform counts and where to start.
