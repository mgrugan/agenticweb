# CardNexus

Pokémon TCG, TCG Pocket and DIGIMON ALYSION decks, card data and prices. Read-only, no auth.

Hosted MCP server `https://cardnexus.app/api/v1/mcp`, listed in the official MCP registry as `app.cardnexus/cardnexus`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current meta decks** (`data.cardnexus_meta_decks.get`): Ranking of the most played competitive decks right now with share of lists. game=tcg: paper Standard (Limitless tournaments 80+ players); game=pocket: TCG Pocket (Limitless tournaments 64+ players) with tier and win rate. game=alysion: DIGIMON ALYSION archetypes with their Master-rank player lists (author, rank reached, link); no win rates or percentages.
- **Pokémon card price movers** (`data.cardnexus_price_movers.get`): Pokémon cards whose TCGplayer market price (USD) rose or fell most over 7 and 30 days (own daily history), plus the most valuable cards.
