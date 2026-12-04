# Dusk Reborn RPG MCP server

Read-only data from Dusk Reborn, a free fan-made browser game: registered forms and market prices.

Hosted MCP server `https://pkmnreborn.com/mcp`, listed in the official MCP registry as `com.pkmnreborn/pokemon-dusk-reborn`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search colored Pokemon** (`data.pokemon_dusk_reborn_search_pokemon.search`): Find colored Pokemon variants on the Pokemon Dusk Reborn Stock Market by name, with their reference price in GC coins (the game's fictional currency), 30 day change and recorded sales. Use this first when you are not sure of the exact form name.
- **Get the last 30 days of market movers** (`data.pokemon_dusk_reborn_get_market_trends.get`): The Stock Market's monthly report: biggest risers and fallers by reference price over the last 30 days, and the most traded colored Pokemon. Amounts are GC coins, a fictional in-game currency.
- **Get the market summary and how prices are made** (`data.pokemon_dusk_reborn_get_market_summary.get`): Totals for the Pokemon Dusk Reborn Stock Market (forms listed and priced, last 30 days of sales and coins traded), when the data was last rebuilt, and a plain explanation of how reference prices are calculated.
