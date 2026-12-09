# Stable News

One news edition a day, ranked by a published rule, in our own words with links to the outlets.

Hosted MCP server `https://stablenews.ai/mcp/news`, listed in the official MCP registry as `ai.stablenews/news`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Morning edition** (`media.news_morning.get`): The reader's daily brief, or a public edition's morning: the briefing's lines by section, each with its countries, who it is about, its score (the story's main at its section's place, the world in a World section, else the edition's home, 0-1) and `mains` (the main at home and at the world), our story page and the outlet; its `pulse` (the loud stories the briefing did not tell, by column, each line with its outlets and the first one's link); its `events` (worth going to: when, where, its link), and what was read for it. The recording reads the same. With no `edition`, the reader's daily brief 
- **Top stories** (`media.news_top.get`): The edition's ranked list of stories, the one its briefing is told from, as made at `as_of`: each story's rank (1 to n, one row a story), our title, where it went (`place`: told in the briefing, in the five, or left out and why), its score (0-1: the edition's perspective, its mains pulled by the edition's stakes), `mains` (the main at the edition's home and at the world, the honest pair), its outlets, our story page, and a piece to ask `why` about. `told_below` names the briefing's stories told from further down the list. With `country`, the stories about it, and a note when we read few of its
