# Crypto Token Wiki

Top 1,000 coins: all-time highs/lows, drawdowns, sourced histories, crashes and dead coins.

Hosted MCP server `https://cryptotokenwiki.com/mcp/`, listed in the official MCP registry as `com.cryptotokenwiki/wiki`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Top coins** (`finance.wiki_list_coins.get`): Top cryptocurrencies by market cap, or sorted by distance from their all-time high (furthest below ATH or closest to ATH).
- **Crypto crashes and dead coins** (`finance.wiki_list_crypto_crashes_and_dead.get`): Sourced history of major crypto crashes (Mt. Gox, The DAO, 2018 winter, Terra/LUNA, FTX, 10 Oct 2025 liquidations…) and dead coins (BitConnect, LUNA, FTT…), with what happened and source links.
- **Search Crypto Token Wiki** (`finance.wiki_search.search`): Search coins, crashes and dead coins by name or symbol. Returns ids for fetch.
