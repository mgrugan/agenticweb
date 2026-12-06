# TheWholeTorah

Torah lessons in six languages: grounded search, cited lessons, sources, honest ask.

Hosted MCP server `https://www.thewholetorah.ai/api/mcp`, listed in the official MCP registry as `ai.thewholetorah/thewholetorah`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Torah lessons** (`search.thewholetorah_search_lessons.search`): Search TheWholeTorah.ai for lessons on a topic, across Mishnah, Tanya, Hayom Yom and Chassidus. Returns titles, links and short excerpts. Use this first to find what exists, then get_lesson for one.
- **Today's Hayom Yom** (`search.thewholetorah_get_daily.get`): The Hayom Yom entry for a civil date (default: today in Jerusalem). Hayom Yom is the Rebbe's calendar of daily Chassidus teachings, one short entry per Hebrew calendar day. Note: the Jewish day begins at nightfall, so after dark the next day's entry applies.
- **List the library** (`search.thewholetorah_list_books.get`): The catalog: every book and collection on TheWholeTorah.ai with its sections and published lesson counts. Use it to see what the library covers before searching.
- **Search the classical sources** (`search.thewholetorah_search_sources.search`): Hybrid search over the classical text corpora themselves (Mishnah, Talmud, Rashi, Rambam, Shulchan Aruch, Tanya, the commentaries and more), separate from our lessons. Returns labeled passages with links where available. Use search_lessons for our teaching; use this for the primary texts.
- **List the topics** (`search.thewholetorah_list_topics.get`): Every topic (concept) on TheWholeTorah.ai: bittul, tzimtzum, teshuvah and more, with how many lessons teach it and how many Chassidut In Depth concept cards. Use it to find a topic's slug for get_topic.
- **List the Chassidut In Depth maamarim** (`search.thewholetorah_list_in_depth.get`): The maamarim explained word by word in Chassidut In Depth (Sefer HaMaamarim 5659 so far): each with its link, its segments and its concept cards.
