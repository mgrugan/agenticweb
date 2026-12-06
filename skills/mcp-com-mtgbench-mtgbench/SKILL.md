# MTG Bench

Magic: The Gathering card search, rules, rulings, deck analysis, brackets, and combo detection.

Hosted MCP server `https://mtgbench.com/mcp`, listed in the official MCP registry as `com.mtgbench/mtgbench`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search cards** (`search.mtgbench_search_cards.search`): Find cards by NAME or by structured filters (colors, color identity, types, mana value, format legality, sets). Use when the query can be expressed as filters: "red instants under 3 mana", "legendary artifacts in Standard", "cards named Bolt". Use semantic_card_search instead when the user describes an EFFECT rather than a filter ("cards that make a treasure when I attack"). Use find_synergies instead when they name cards they already have and want things that pair with them. Searches every Magic card; use search_my_collection to search only what the user owns. `limit` defaults to 25 and caps 
