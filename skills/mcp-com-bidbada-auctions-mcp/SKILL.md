# Bidbada Global Auctions

Public court & tax real-estate auctions in Japan, South Korea, and Spain (read-only facts).

Hosted MCP server `https://mcp.bidbada.com/v1`, listed in the official MCP registry as `com.bidbada/auctions-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Court & Public Real Estate Auctions** (`tools.auctions_mcp_search_auctions.search`): Search active government court and tax real estate auctions across Japan (JP: BIT + Koubai), South Korea (KR: Supreme Court), Spain (ES: BOE), Italy (IT: PVP), and Germany (DE: ZVG-Portal). Returns structured facts, prices, deadlines, and canonical Bidbada dossier/Markdown URLs.
- **Get Real-Time Auction Market Statistics** (`tools.auctions_mcp_get_auction_market_stats.get`): Return live aggregated counts of active court/public real estate auctions and completed Bada AI dossiers across South Korea (KR), Japan (JP), Spain (ES), Italy (IT), and Germany (DE).
- **List Upcoming Auction Bid Deadlines** (`tools.auctions_mcp_list_upcoming_deadlines.get`): List active court and public real estate auctions closing within the next N days (1-60) for Japan (JP), South Korea (KR), Spain (ES), Italy (IT), or Germany (DE), ordered by soonest deadline.
