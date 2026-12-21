# Card Nexus: Pokémon TCG & DIGIMON ALYSION

Pokémon TCG/Pocket meta, decks & prices + DIGIMON ALYSION cards and Master deck lists

Hosted MCP server `https://cardnexus.app/api/v1/mcp`, listed in the official MCP registry as `app.cardnexus/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Current meta decks** (`tools.mcp_meta_decks.get`): Ranking of the most played competitive decks right now with share of lists. game=tcg: paper Standard (Limitless tournaments 80+ players); game=pocket: TCG Pocket (Limitless tournaments 64+ players) with tier and win rate. game=alysion: DIGIMON ALYSION archetypes with their Master-rank player lists (author, rank reached, link); no win rates or percentages.
- **Pokémon card price movers** (`tools.mcp_price_movers.get`): Pokémon cards whose TCGplayer market price (USD) rose or fell most over 7 and 30 days (own daily history), plus the most valuable cards.
