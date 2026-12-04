# PokemonLore MCP

Pokédex, team coverage, type matchups, stat calculator, TCG Pocket and Simplified Chinese PTCG.

Hosted MCP server `https://pokemonlore.com/mcp`, listed in the official MCP registry as `com.pokemonlore/pokemonlore`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Pokémon TCG Pocket Cards** (`tools.pokemonlore_search_tcg_pocket_cards.search`): Search Pokémon TCG Pocket cards by name, card ID (e.g. 'A1-001'), expansion, energy type, rarity, ex status, full-art status, or artist. Call with no filters to also inspect available expansions, types, and rarities.
- **Search Simplified Chinese PTCG Cards** (`tools.pokemonlore_search_ptcg_chs_cards.search`): Search Simplified Chinese Pokémon TCG (PTCG-CHS) cards across all 245+ products and 24,500+ printings by Chinese name, verified English Pokémon name (e.g. 'Charizard ex', '皮卡丘'), product code (e.g. 'CSV10C', '151C'), collector number, rarity, card type, energy attribute, or series. Call with no filters to list the latest Chinese TCG products.
