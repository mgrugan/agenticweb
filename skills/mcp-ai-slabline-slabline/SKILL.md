# Slabline

Values graded sports cards and Pokémon/TCG slabs by grade from real sales. Free, read-only.

Hosted MCP server `https://slabline.ai/mcp`, listed in the official MCP registry as `ai.slabline/slabline`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search graded cards** (`tools.slabline_search_cards.search`): Search Slabline's catalogue of graded and raw trading cards (sports and TCG; PSA, BGS, SGC, CGC) by player or character, set, year and grade. Returns up to 10 matches with their current Slabline value, best match first (the parallel the query names, or the base card), then highest value, each with a slug for value_card. raw_value is the price of an ungraded copy of the card: it is the same on every grade of that card and is not the graded value; market_value null means no graded value is published for that grade.
- **Search cards** (`tools.slabline_search.search`): Search Slabline for trading cards (sports and TCG) by player or character, set, year and grade. Returns up to 10 matches, each with an id to pass to fetch.
