# Cryptowisser News

Latest crypto news, stories and articles from Cryptowisser, with news cards linking to full stories.

Hosted MCP server `https://www.cryptowisser.com/mcp/server`, listed in the official MCP registry as `com.cryptowisser/news`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest News** (`finance.news_latest_news.get`): Get the latest crypto news from Cryptowisser. Use this for general questions like "What's the latest crypto news?", "What happened in crypto today?" or "Any crypto news?". By default the stories our editors feature on the front page come first, followed by the newest articles; set by_date to true for strictly newest first. Use from/to for a specific period, e.g. "news from last week". Returns 5 articles by default. Each article has a headline, short summary, date, age and a link to the full story on cryptowisser.com.
- **Trending Stories** (`finance.news_trending_stories.get`): Get the biggest ongoing crypto stories of the past week, as covered by Cryptowisser, each with its latest articles. Suited to questions about the big or developing stories in crypto.
- **Search News** (`finance.news_search_news.search`): Search Cryptowisser news by keywords. How matching works: - If the whole query is a known coin, company, person, regulator or country (names, tickers and aliases like "ETH" or "CZ" work), you get articles tagged with that entity. - Otherwise an article matches only if EVERY keyword appears in its headline or summary. Matching is case-insensitive and on partial words ("ETF" also matches "ETFs"). There are no synonyms and no relevance ranking. - Queries of 1 to 3 distinctive keywords work best: "bitcoin price" matches articles, while a full question like "why is bitcoin down" usually matches not
