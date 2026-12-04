# Slabline

Values graded sports cards and Pokémon/TCG slabs by grade from real sales. Free, read-only.

Hosted MCP server `https://slabline.ai/mcp`, listed in the official MCP registry as `ai.slabline/slabline`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search graded cards** (`tools.slabline_search_cards.search`): Search Slabline's catalogue of 1.5M+ graded cards (PSA/BGS/SGC/CGC) by player, set, or year. Returns up to 10 matches with their current Slabline value, highest-value first.
- **Search cards** (`tools.slabline_search.search`): Search Slabline for graded trading cards (sports & TCG) by player, set, or year. Returns matches, each with an id to pass to fetch.
