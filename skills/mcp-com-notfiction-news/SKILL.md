# notfiction: is it real?

Is it real? Check claims and links against dozens of newsrooms. News scored by how many report it.

Hosted MCP server `https://notfiction.com/mcp`, listed in the official MCP registry as `com.notfiction/news`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the news** (`media.news_search_news.search`): Search current and recent news stories by person, place, topic or headline words. Each result says how many independent newsrooms reported it (the newsroom score), who reported it first, and links to the original reporting.
- **Top stories now** (`media.news_top_stories.get`): The biggest news stories right now, ranked by how many independent newsrooms are reporting them and how recent they are. Optionally one section. Includes the facts the coverage agrees on when available.
- **Today’s briefing** (`media.news_news_briefing.get`): A short briefing: the ~10 biggest stories that 3+ newsrooms are reporting, each with the facts their coverage agrees on. Good for "what's going on today?"
- **Who broke it first** (`media.news_newsroom_track_record.get`): Which newsrooms break stories first that others then confirm. With no newsroom: the 30-day ranking. With a newsroom name: its 90-day record and recent scoops.
