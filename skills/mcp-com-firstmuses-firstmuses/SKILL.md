# First Muses

Find and apply to Korean review campaigns (체험단). Browse without login; sign in to act.

Hosted MCP server `https://api.firstmuses.com/mcp`, listed in the official MCP registry as `com.firstmuses/firstmuses`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **공고 검색** (`search.firstmuses_search_campaigns.search`): Searches open influencer and product review campaigns (체험단, 협찬, 리뷰어 모집) in South Korea on First Muses(퍼스트뮤즈), which gathers listings from multiple Korean campaign sites. Filters by keyword, channel, category, region, district, campaign type and closing date, and sorts by deadline, low competition, newest or popularity. Returns title, benefit, region, deadline, openings, applicants when checked within a day, and links. It does not submit applications.
- **검색 조건** (`search.firstmuses_list_filter_options.get`): Lists the channel, category, region, campaign type and sort codes accepted by search_campaigns on First Muses(퍼스트뮤즈), with Korean names. Pass a region to also get its districts (시군구).
- **모집 현황** (`search.firstmuses_get_campaign_stats.get`): Returns how many review campaigns (체험단) are open now on First Muses(퍼스트뮤즈), how many close within three days and how many source sites are covered.
- **공고 출처** (`search.firstmuses_list_sources.get`): Lists the Korean campaign sites that First Muses(퍼스트뮤즈) gathers listings from, with URL, number of open campaigns and last check time.
- **통합 찾기** (`search.firstmuses_search.search`): Searches First Muses(퍼스트뮤즈) campaigns and guide articles (체험단 공고와 가이드) with one query and returns ids and URLs for fetch.
