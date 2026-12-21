# 787daily — Puerto Rico

Puerto Rico news, live power, water, ferry and storm status, and the On the Water guide. Read-only.

Hosted MCP server `https://mcp.787daily.com/mcp`, listed in the official MCP registry as `com.787daily/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Puerto Rico Morning Brief** (`media.mcp_get_daily_briefing.get`): Today's Morning Brief from 787daily: the day's top Puerto Rico stories as the brief curates them, in its order, each with its one-line takeaway. Each story's url is 787daily's summary page; sourceUrl is the outlet's original report, most of them in Spanish (null for 787daily's own pieces). moreAt is the brief itself. Returns summaries + links only; for the newest stories as they publish, use keyword_search_news with no query.
- **Search Puerto Rico news by keyword** (`media.mcp_keyword_search_news.search`): Keyword search over 787daily's Puerto Rico news archive by title/summary and optional section (Act 60 stories count as business). Accents are optional: 'mayaguez' finds Mayagüez. Returns news only (no guide listings), newest first, each with a link to 787daily's summary page, which credits and links the outlet's original report; 787daily's own desk pieces, running-story timelines and feature stories (/features/) are in it too. For semantic/vector search, use search_news.
- **Search Puerto Rico news by keyword (legacy name)** (`media.mcp_search_pr_news.search`): Legacy alias for keyword_search_news. Keyword search over title/summary and optional section; use search_news for semantic/vector search.
- **787daily news sections** (`media.mcp_list_sections.get`): List 787daily's news sections (categories) and what each covers.
- **Surf, dive and kite spots** (`media.mcp_list_condition_spots.get`): List every 787daily Puerto Rico adventure spot with its activities and the CURRENT activity-window verdict (good/fair/marginal/poor, scored from buoy + marine data at the site's last build). Use a spot's key with get_conditions for live numbers.
- **Search Puerto Rico news by meaning** (`media.mcp_search_news.search`): Semantic vector search over 787daily's Puerto Rico news corpus. Returns the most relevant article matches (title, URL, topic, date, score, and for a story the outlet that reported it: source, sourceUrl) for a free-text query — without generating an answer. Use this when you want matching articles rather than a synthesized answer. Every url is absolute. Limited to 30 calls a minute per client (the site's own limit); keyword_search_news has no such cap. (Written answers for people are at https://787daily.com/ask; there is no answer tool here.)
