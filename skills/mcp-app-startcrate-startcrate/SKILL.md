# StartCrate

Find open-source agent skills, AI dev tools, trending repos and tool comparisons; read the forum.

Hosted MCP server `https://startcrate.app/mcp`, listed in the official MCP registry as `app.startcrate/startcrate`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the StartCrate catalog** (`search.startcrate_search_catalog.search`): Full-text search over StartCrate's catalog of open-source AI agent skills, developer tools, trending GitHub repositories and Product Hunt launches. Use it when the user wants a project, library, skill or tool for a task ("an MCP server for Postgres", "Claude Code skills for testing") or names one. Returns up to 20 matches, best first, each with its StartCrate page, source link, licence and stars. Paid StartCrate packs only with kind "pack". When the query names a tool StartCrate has a tool page for (e.g. "supabase"), that page is listed first; get_tool gives its details.
- **Newest items on StartCrate** (`search.startcrate_list_new.get`): The StartCrate live feed: free skills, tools, trending repositories and launches in the order StartCrate first found them, newest first. Without a kind, the kinds take turns so one busy source cannot fill the list. Use it when the user asks what is new, without a specific topic. Up to 20 items; optionally one kind.
- **Trending on StartCrate** (`search.startcrate_list_trending.get`): Items that gained the most GitHub stars over the last 7 days, most first, with the number of days each count really covers (StartCrate may have less history than a week). Use it when the user asks what is popular or trending. Up to 20 items.
- **AI news headlines** (`search.startcrate_get_news.get`): The latest AI news headlines StartCrate collects from AI labs and news sites, newest first, at most three per source: headline, source, date and link only. Use it when the user asks about recent AI news. Up to 20 headlines.
- **StartCrate forum topics** (`search.startcrate_forum_list_topics.get`): The topics (boards) of the StartCrate community forum, with their slugs. Use it before forum_create_thread to pick a topic, or to narrow forum_search.
- **Search the StartCrate forum** (`search.startcrate_forum_search.search`): Finds visible threads in the StartCrate community forum whose title or post contains the query, newest first: title, URL, topic, score, reply count and date. Up to 20 threads; optionally one topic. Use forum_get_thread to read one.
