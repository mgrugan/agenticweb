# co.vincap/listed-wine-companies

Wine companies, listed and private (FR, UK): index, results, owners, accounts; sourced. Not advice.

Hosted MCP server `https://vincap.co/api/mcp`, listed in the official MCP registry as `co.vincap/listed-wine-companies`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **VINCAP Wine Stock Index** (`search.listed_wine_companie_get_wine_stock_index.get`): The VINCAP Wine Stock Index (BCWINE): live level, published close, constituents with symbol, country, exchange and weight. Prices are delayed. Example: {}
- **Wine stocks investor calendar** (`search.listed_wine_companie_get_investor_calendar.get`): The next results dates, AGMs and dividends of listed wine companies, from issuer and exchange sources. Free: the next 5 rows. The full calendar with recorded outcomes: the paid x402 route in `paid`. Example: {"symbol":"TWE.AX"}
- **Estates owned by listed wine companies** (`search.listed_wine_companie_get_estates.get`): Which estates, wineries and vineyards a listed wine company owns. Free: the count and names. The full monthly record with history and source probes: the paid x402 route in `paid`. Example: {"symbol":"TWE.AX"}
- **Rank listed wine companies** (`search.listed_wine_companie_rank_wine_companies.get`): Every listed wine company VINCAP tracks (index constituents and tracked companies), ranked on the weights you set, 0-5 each: growth (revenue growth, latest period), margin (net margin), y1 (1-year share price), wine (wine share of revenue), from_high (further below the 52-week high scores higher). Each company scores by its percentile inside the universe; one missing a weighted figure is listed unscored, never scored as zero. Each row carries the figures and the results period. Example: {"weights":{"growth":2,"margin":3},"include":"index"}
- **Find a wine company — listed or private** (`search.listed_wine_companie_search_wine_companies.search`): Search every wine company VINCAP keeps by name, symbol, SIREN, Companies House number or owner's name: the listed companies, the French register (private wine companies with public accounts), the UK register (wine makers and wholesalers) and the owners of the largest private wine companies in ten more countries. Each hit carries its id, place, latest revenue, owner or controller with how it is known, and the tool to call next. Example: {"query":"Gallo"}
