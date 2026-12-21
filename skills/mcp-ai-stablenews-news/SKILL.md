# Stable News

One news edition a day, ranked by a published rule, in our own words with links to the outlets.

Hosted MCP server `https://stablenews.ai/mcp/news`, listed in the official MCP registry as `ai.stablenews/news`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Morning edition** (`media.news_morning.get`): The reader's daily brief, or a public edition's morning: the briefing's lines by section, each with its countries, who it is about, its score (the story's main at its section's place, the world in a World section, else the edition's home, 0-1) and `mains` (the main at home and at the world), our story page and the outlet; its `pulse` (the loud stories the briefing did not tell, by column, each line with its outlets and the first one's link); its `events` (worth going to: when, where, its link), and what was read for it. The recording reads the same. With no `edition`, the reader's daily brief 
- **Top stories** (`media.news_top.get`): The top stories as of this hour: the ranked list of the last hours, made again through the day (`as_of` says when, `which` is now); or the morning's list, the one the briefing was told from (`which` is morning), when this hour's is not fresh or `list` asks for it. Each story's rank (1 to n, one row a story), our title, what the morning's briefing did with it (`place`: told in the briefing, told as it stood that morning, left out and why, or not on the morning's list), its score (0-1: the edition's perspective, its mains pulled by the edition's stakes), `mains` (the main at the edition's home a
