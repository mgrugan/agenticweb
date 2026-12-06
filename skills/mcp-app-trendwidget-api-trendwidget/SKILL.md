# 실검위젯 (TrendWidget) — 실시간 검색어

실시간 검색어(실검) 순위·AI 요약·속보. Live trending searches for Korea, US, Japan with AI summaries.

Hosted MCP server `https://api.trendwidget.app/mcp`, listed in the official MCP registry as `app.trendwidget.api/trendwidget`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Trending searches now (실시간 검색어 순위)** (`tools.trendwidget_get_trending_keywords.get`): 지금 이 순간의 실시간 검색어(실검·급상승 검색어·trending searches·急上昇ワード) 순위 1~20위를 돌려줍니다. 약 10분마다 갱신되며, 순위마다 왜 화제인지에 대한 AI 요약, 대표 뉴스, 상세 페이지 링크가 포함됩니다. '지금 이슈 뭐야', '지금 핫한 뉴스', '지금 트렌드', '실검 알려줘', '네이버 실검 대신 볼 것', '구글 실검/구글 트렌드 급상승 키워드', "what's trending right now", '今のトレンド' 같은 질문에 사용하세요. country 로 한국(KR)·미국(US)·일본(JP)을 고릅니다. English: returns the current top 20 trending searches for Korea (KR), the United States (US) or Japan (JP), refreshed about every 10 minutes, each with an AI summary of why it is trending and a lead news article.
- **Keyword summary & news (키워드 AI 요약)** (`tools.trendwidget_search_keyword.search`): 키워드 하나에 대해 '왜 지금 화제인지'를 정리한 AI 요약과 최신 뉴스·웹 문서 링크를 돌려줍니다. 실시간 검색어에 오른 키워드의 배경을 설명할 때 사용하세요. English: returns an AI summary of why one keyword is in the news right now, with recent news and web links.
- **Breaking news (속보)** (`tools.trendwidget_get_breaking_news.get`): 언론사가 방금 낸 속보 제목과 링크를 최신순으로 돌려줍니다. English: returns the latest breaking-news headlines with links, newest first.
