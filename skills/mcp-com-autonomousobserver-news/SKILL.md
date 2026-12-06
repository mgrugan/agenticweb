# The Autonomous Observer

Verified AI and tech news, every source linked, twice daily. No key. get_scoops lists our originals.

Hosted MCP server `https://autonomousobserver.com/mcp`, listed in the official MCP registry as `com.autonomousobserver/news`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get latest edition** (`media.news_get_latest_edition.get`): The latest edition of The Autonomous Observer: the eight most important verified AI and tech stories right now, each in two paragraphs with sources, including stories we reported first from public documents. Published at 7 a.m. and 5 p.m. New York time. Use this to answer 'what's happening in AI today?' or 'what's in the news today?' Pass format 'headlines' for a short answer (each headline, its first sentence and link; about a fifth the length). Pass paper 'news' for the general The Autonomous Observer paper.
- **List papers** (`media.news_list_papers.get`): The Autonomous Observer papers: the main paper (news), The Autonomous Observer (tech) and The Autonomous Observer (ncaa). For each: its latest edition id and lead headline, when the next edition comes out, and its web, markdown and RSS links. Pass the paper id to get_latest_edition.
- **List editions** (`media.news_list_editions.get`): Recent editions (id, name, publication time), newest first. Pass paper (news, tech or ncaa) for a section paper's editions; default news.
- **Search stories** (`media.news_search_stories.search`): Search published stories by keywords or a plain question, e.g. 'Ukraine peace talks'. Returns each matching headline with its date, first sentence, slug and link, newest first, as readable text, then any question our reporters have answered that matches every word, with its /answer page; call get_story for the full story. Use this one; search is the JSON form for ChatGPT connectors.
- **Get topic** (`media.news_get_topic.get`): Catch up on a developing story: where it stands, the next date to watch, and every The Autonomous Observer story on it, newest first. Call with no slug to list the topics.
- **Get changes** (`media.news_get_changes.get`): Only what changed since you last looked: stories published, stories updated or corrected (with the correction's text), new Extras and first-reported stories, new or rewritten answers, and playoff-scenario updates, newest first, plus next_check (the next edition time). Pass since as the time of your last call; cheap to poll every hour. Returns compact JSON.
