# Trend News Agency

Trend News Agency: search and read 2.6M articles on Azerbaijan, the Caspian and Central Asia.

Hosted MCP server `https://api.trend.az/mcp`, listed in the official MCP registry as `az.trend/news`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check access level** (`media.news_trendaz_whoami.get`): Report which Trend News Agency access tier this connection has, which tools it may call, and what its request budget is. Call this first when a Trend tool is refused or returns less than expected — it distinguishes "not permitted at your tier" from "no such data".
- **What Trend covers** (`media.news_trendaz_coverage_get.get`): Describe what the Trend News Agency archive covers: which language editions exist and their canonical hosts, which regions and beats the agency reports on, and the terms under which its text may be used. Call this before a first search to find out whether Trend is a useful source for a question, and which language edition to search.
- **Browse Trend headlines** (`media.news_trendaz_news_list.get`): List Trend News Agency headlines newest first, optionally narrowed by section, tag, author or a date range. Returns metadata only — headline, date, section, byline, excerpt and the canonical URL — never article text; follow up with trendaz_article_get for the ones worth reading. Use this to answer "what has Trend published about X" or "what did Trend report that week".
- **Most-read Trend articles** (`media.news_trendaz_trending.get`): List the most-read Trend News Agency articles of the last day, week or month, ordered by readership rather than by date. Use it for "what is Trend's audience paying attention to" — a different question from "what is the latest news", which is trendaz_news_list.
- **Trend bylines by volume** (`media.news_trendaz_author_stats.get`): Rank Trend News Agency journalists by how many articles they published over a date range, across all three editions or one of them. Use it for "who filed most today", "how much did this desk publish last week", or to find the id of a prolific byline to pass to trendaz_news_list. Counts published articles only. It measures volume, not quality or reach — trendaz_trending is the readership question.
