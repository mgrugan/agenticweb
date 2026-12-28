# EuropeAI Radar

European AI news, daily: search every story, read the Weekly, find AI events. With source links.

Hosted MCP server `https://api.europeairadar.com/mcp`, listed in the official MCP registry as `com.europeairadar/news`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Top stories** (`media.news_get_briefing.get`): The most important European AI stories of a period (today, this week, this month), ranked by EuropeAI Radar's editorial score. Use for "what's new" or the latest from some countries or a field. To find a specific topic, company or law, use search_news instead.
- **Search stories** (`media.news_search_news.search`): Search every European AI story since mid-June 2026, best match first. Matches both the words and the meaning of the query, so a topic in plain words also works. Use for a specific topic, company, person, law or place; pass `days` for recent news only. Put countries and fields in the filters, not in the query. To compare countries, call once per country.
- **Weekly analysis** (`media.news_get_weekly_overview.get`): The Weekly: EuropeAI Radar's analysis of the week in European AI, written by AI from the week's stories and reviewed by a human editor before publishing. Use for "the big picture", "what mattered this week", or an earlier week's analysis.
- **AI events** (`media.news_list_events.get`): Upcoming AI events (meetups, conferences, workshops, hackathons, talks) in Germany, Austria, Switzerland and Romania, checked by hand each week, soonest first. Other countries are not covered yet.
