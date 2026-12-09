# CamFeed Journalism Archive

Archive and story-tip intake for Australian AI & tech investigative reporter Cameron Wilson.

Hosted MCP server `https://camfeed.cameronwilson.com.au/mcp`, listed in the official MCP registry as `au.com.cameronwilson.camfeed/camfeed`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Cameron Wilson's journalism** (`tools.camfeed_search.search`): Use this when someone asks about Australian journalist Cameron Wilson, his reporting, biography, appearances, or published work. Search the public CamFeed archive and return canonical, citable results. Use fetch to retrieve a selected result.
- **Latest work** (`tools.camfeed_latest_work.get`): Use this when someone asks for Cameron Wilson's latest or recent published work. Return recent public items from the same canonical source as CamFeed RSS and JSON.
- **Featured work** (`tools.camfeed_featured_work.get`): Use this when someone asks for Cameron Wilson's best, signature, representative, or recommended journalism. Return the pieces he would point a new reader to first.
- **Advanced journalism search** (`tools.camfeed_search_journalism.search`): Use this for advanced searches of Cameron Wilson's public archive when source, content type, date filters, transcript matching, or matched snippets are needed. Query is optional; pass only filters to enumerate. Prefer search and fetch for OpenAI knowledge retrieval.
- **Work by topic** (`tools.camfeed_work_by_topic.get`): Use this when someone asks what Cameron Wilson has published on a particular topic. Match declared or derived topics, titles, and text.
- **Recommended reading** (`tools.camfeed_recommended_reading.get`): Use this when someone wants a short, curated reading list of Cameron Wilson's work on a topic. Do not use it for exhaustive archive enumeration.
