# Nsɛm24: Ghana News

Ghana news from every newsroom: top stories, search, coverage counts, fact-check and tone.

Hosted MCP server `https://nsem24.com/mcp`, listed in the official MCP registry as `com.nsem24/news`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Top Ghana stories now** (`media.news_ghana_top_stories.get`): The biggest Ghana news stories right now, ranked by how many Ghanaian newsrooms are reporting each one and how recent it is (last 30 hours). Each story lists every newsroom that carried it. Use for "what's happening in Ghana today" or the news in one section.
- **Search Ghana news** (`media.news_search_ghana_news.search`): Searches the last 7 days of news from Ghana's newsrooms by word or phrase (a person, place, party, company or topic, e.g. "galamsey", "Black Stars", "cedi", "Bawumia"). Reports of the same event are grouped, with the number of newsrooms that carried it. Newest first unless sorted by coverage.
- **Is it true? Check a forward or headline** (`media.news_check_ghana_claim.get`): Checks a WhatsApp forward, social media post, headline or link against every story Ghana's newsrooms published in the past 7 days. Returns whether any Ghanaian newsroom reported it, which ones and when it was first reported, or that none did. Not reported does not prove false: say so when you relay the result.
- **Tone of Ghana's news** (`media.news_ghana_news_sentiment.get`): How negative or positive Ghana's news is over the last 6, 24, 72 or 168 hours: overall, by section and by newsroom, with the most negative and most positive stories. One vote per news event; scores run from -1 (very negative) to +1 (very positive).
- **What Ghana is searching for** (`media.news_ghana_trending_searches.search`): Today's top Google searches in Ghana, each matched to the Ghana news story that explains it.
