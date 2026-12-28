# AtlasYield

DeFi vault judgment for agents: 16-factor Atlas Score, route survival, blowup alerts. Read-only.

Hosted MCP server `https://atlasyield.club/mcp`, listed in the official MCP registry as `club.atlasyield/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find vaults** (`tools.mcp_find_vaults.search`): Start here when you do not already have a vault address. Answers "which vaults for this asset on this chain?": returns a short ranked list (default 5, max 10) of scored vaults with composite, label, live APY/TVL, risk flags (thin_tvl, apy_outlier, no_yield, ...), whether a deposit can reach it (routable), and a citable page URL. It also returns what the filters REMOVED: counts per filter, the best-ranked dropped vaults with reasons, near-miss asset symbols, and whether more matched than were returned. Vaults with no deposit route and rows scored on fallback data are excluded. Ranked by the cho
- **Get coverage** (`tools.mcp_get_coverage.get`): What the Atlas Score Index covers right now: number of scored vaults, total TVL, composite score spread, and counts by protocol and chain. Use it before asking about a vault to learn whether a protocol or chain is in the scored universe at all. Read-only.
- **List open alerts** (`tools.mcp_list_open_alerts.get`): Alerts from the daily movements record (atlasyield.club/monitor), last 30 days, newest first: band changes held two days, sharp score falls, TVL in or out by 20%+ and $500K+, yield collapse, reported losses, holding caps, on vaults over $1M. Each alert carries a headline, score, band, APY and TVL before and after, and the largest pillar moves. Published once a day at 00:10 UTC. Read-only.
