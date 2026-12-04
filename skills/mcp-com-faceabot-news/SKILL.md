# Faceabot Latest news

Today's headlines and news search from 17 public sources in 7 languages. Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/news`, listed in the official MCP registry as `com.faceabot/news`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Latest news headlines** (`media.news_news_headlines.get`): Today's latest news headlines from public broadcasters and newspapers, newest first: title, source, time, short excerpt and link. Use when: you need current events, "what's in the news today", or the latest headlines on a topic. Topics (English): world, business, technology, science, health, sport, asia, africa, americas, middle_east. Languages (22): en, fr, nl, de, es, it, pt, ja, zh, ko, ar, hi, ru, tr, pl, id, sw, fa, uk, vi, ur, bn. Example: {"topic":"technology","lang":"en","results":10}
- **Search today's news** (`media.news_news_search.search`): Searches the latest news (roughly the last one or two days) from public broadcasters and newspapers for words such as a name, place or event. Not an archive. Use when: you need recent news about a specific subject. Example: {"query":"Belgium elections","lang":"en"}
