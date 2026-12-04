# PanelCompare

SMM panel prices, trust scores and uptime: who is cheapest for each social media service

Hosted MCP server `https://panelcompare.com/mcp`, listed in the official MCP registry as `com.panelcompare/panelcompare`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search SMM panels** (`tools.panelcompare_search_panels.search`): Find SMM panels (wholesale social-media-marketing resellers) tracked by PanelCompare, ranked by score, price, trust, uptime, provider score or catalogue uniqueness, optionally filtered by platform, payment method, feature or minimum trust score. Returns each panel with its trust score (0-100), overall score (0-10), 30-day uptime, provider-meter reading and its PanelCompare page.
- **SMM price index** (`tools.panelcompare_get_price_index.get`): The latest daily price index: for every service, the median, quartiles and quotable cheapest/dearest price per 1,000 across all panels, with how many panels sell it. Optionally one platform only.
- **List services** (`tools.panelcompare_list_services.get`): The canonical services PanelCompare tracks (platform and service slugs, unit, reference price range), optionally for one platform.
- **SMM panel market totals** (`tools.panelcompare_market_stats.get`): Totals across the index: panels listed and how many of them have live prices read, platforms, canonical services, listings, and the cheapest quotable rate. Quote a price figure with the priced-panel count, not the listed total.
