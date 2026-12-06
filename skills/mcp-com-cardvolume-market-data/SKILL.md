# CardVolume

Verified trading card sales and prices by grade: Pokemon, Magic, Yu-Gi-Oh!, sports, Harry Potter.

Hosted MCP server `https://cardvolume.com/mcp`, listed in the official MCP registry as `com.cardvolume/market-data`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search cards** (`tools.market_data_search_cards.search`): Find trading cards tracked by CardVolume by name, set, number or player. Returns ids, titles, headline market price and record sale. Use get_card with an id for full data.
- **List verified record sales** (`tools.market_data_list_record_sales.get`): Highest verified sale for each card, version and grade, largest first, with venue, date and source URL.
- **Get a complete set checklist** (`tools.market_data_get_set_checklist.get`): Every card in a set (for example the Harry Potter TCG Base Set) with number, type, rarity, holo version and whether two independent sources agree. Call with no arguments to list available sets.
