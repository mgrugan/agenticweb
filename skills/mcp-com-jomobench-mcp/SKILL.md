# JomoBench

fomo app spot fee quotes, the measured realized fee rate, referral facts, site search. Read-only.

Hosted MCP server `https://jomobench.com/mcp`, listed in the official MCP registry as `com.jomobench/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **fomo realized spot fee rate (measured)** (`search.mcp_realized_fee.get`): What fomo spot traders actually paid in fomo fees as a share of spot volume, measured from DefiLlama's fomo Wallet fee and volume data (fees on all chains divided by volume, same days, closed days only), against the 0.50% sticker rate. Returns the last 30 days, the last 7 days, the last complete month and every month since July 2026; pass month ("YYYY-MM") for one month.
- **fomo referral facts and JomoBench's referral state** (`search.mcp_get_referral_info.get`): What a fomo referral code does for the trader (0.50% becomes 0.45%; nothing else changes), when it can be applied, what fomo pays the referrer, and whether JomoBench has a fomo code (today it does not). Pass venue "fomo" (default), another app JomoBench links to, or "all".
- **Search JomoBench** (`search.mcp_search_site.search`): Find JomoBench pages (fees, the bench measurements, guides, explainers, comparisons, data, news) for a question or keyword. Returns titles, one-line summaries and URLs; read the page for its dated short answer.
