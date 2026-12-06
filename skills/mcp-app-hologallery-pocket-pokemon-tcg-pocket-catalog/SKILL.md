# Pokemon TCG Pocket Catalog

Look up Pokemon TCG Pocket cards, sets, packs, and evaluate decks with battle simulations.

Hosted MCP server `https://pocket.hologallery.app/mcp`, listed in the official MCP registry as `app.hologallery.pocket/pokemon-tcg-pocket-catalog`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search cards** (`shopping.pokemon_tcg_pocket_c_search_cards.search`): Search the Pokémon TCG Pocket card catalog by name, attack, ability, artist, or id, with optional filters for set, energy type, stage, card kind, rarity, Trainer subtype, HP range, weakness, and retreat cost. Returns up to 20 summarized cards plus the total number of matches.
- **List sets** (`shopping.pokemon_tcg_pocket_c_list_sets.get`): List every Pokémon TCG Pocket set with its id and localized name. Use the ids to filter search_cards by set.
- **List packs** (`shopping.pokemon_tcg_pocket_c_list_packs.get`): List every Pokémon TCG Pocket booster pack with its id, parent set id, and localized name. Pack ids identify where a printing can be pulled.
- **List locales** (`shopping.pokemon_tcg_pocket_c_list_locales.get`): List every locale code the catalog has translations for. Pass one as 'locale' to any other tool for localized card, set, and pack names.
- **Catalog info** (`shopping.pokemon_tcg_pocket_c_catalog_info.get`): Catalog metadata: game version, schema version, card/printing/set/pack counts, and supported locales. Quote the game version alongside any simulation result so the evidence stays pinned to the data it was computed from.
