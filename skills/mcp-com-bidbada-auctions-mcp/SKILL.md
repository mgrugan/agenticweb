# Bidbada Global Auctions

7-country public real-estate court auctions & historical benchmarks (KR, JP, ES, IT, DE, FR, US).

Hosted MCP server `https://mcp.bidbada.com/v1`, listed in the official MCP registry as `com.bidbada/auctions-mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search 7-Country Court & Public Real Estate Auctions** (`tools.auctions_mcp_search_auctions.search`): Search active government court and tax real estate auctions across all 7 live countries: South Korea (KR: Supreme Court), Japan (JP: BIT + Koubai), Spain (ES: BOE), Italy (IT: PVP), Germany (DE: ZVG-Portal), France (FR: CNB avoventes.fr), and United States (US: NJ, PA, OH, DE, IL, LA Sheriff Sales). Returns structured facts, prices, deadlines, and canonical Bidbada dossier/Markdown URLs.
- **Get Live 7-Country Auction Market Statistics** (`tools.auctions_mcp_get_auction_market_stats.get`): Return live aggregated counts of active court/public real estate auctions and completed Bada AI dossiers across all 7 countries: South Korea (KR), Japan (JP), Spain (ES), Italy (IT), Germany (DE), France (FR), and United States (US: NJ, PA, OH, DE, IL, LA).
- **Get 7-Country Historical Auction Benchmarks & Statutory Closing Costs** (`tools.auctions_mcp_get_auction_market_benchmark.get`): Return historical court auction outcome benchmarks (P25/P50/P75 winning-price-to-reference ratios, sell-through rates, regional distributions, and typical statutory transfer/registration closing-cost %) across South Korea (KR), Japan (JP), Spain (ES), Italy (IT), Germany (DE), France (FR), and United States (US). Read-only reference statistics compiled from public court records; not appraisals or bid advice.
- **List Upcoming 7-Country Auction Bid Deadlines** (`tools.auctions_mcp_list_upcoming_deadlines.get`): List active court and public real estate auctions closing within the next N days (1-60) across KR, JP, ES, IT, DE, FR, or US (NJ, PA, OH, DE, IL, LA), ordered by soonest deadline.
