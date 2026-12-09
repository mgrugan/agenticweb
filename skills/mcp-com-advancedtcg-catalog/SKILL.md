# AdvancedTCG Pokémon card catalog

Find Pokémon TCG cards, sets in 13 languages and AdvancedTCG price guides. Read-only.

Hosted MCP server `https://advancedtcg.com/mcp`, listed in the official MCP registry as `com.advancedtcg/catalog`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Pokémon cards** (`shopping.catalog_search_cards.search`): Find Pokémon TCG cards by name, number and/or set (e.g. "Charizard ex 199", "Pikachu 151", "Umbreon VMAX Evolving Skies"). Returns name, number, set, language, rarity, release date and the AdvancedTCG card page link. Prices are not included; members see them on the linked page.
- **Find Pokémon card sets** (`shopping.catalog_find_sets.search`): List Pokémon TCG sets (about 1,500 in 13 languages), newest first, optionally filtered by name and language. Returns release date, era, card count and set page link.
- **List AdvancedTCG guides** (`shopping.catalog_list_guides.get`): Published AdvancedTCG guides for Pokémon card collectors and sellers (card conditions, grading, Japanese vs English prices, valuing a collection), with their data dates.
