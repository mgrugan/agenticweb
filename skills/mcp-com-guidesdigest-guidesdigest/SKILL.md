# GuidesDigest

Find IT certification study guides (CompTIA, AWS, Cisco, Microsoft) and get the link to buy them.

Hosted MCP server `https://guidesdigest.com/api/mcp`, listed in the official MCP registry as `com.guidesdigest/guidesdigest`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search study guides** (`search.guidesdigest_search_guides.search`): Search GuidesDigest's study guides by exam code (e.g. N10-009, CLF-C02, 200-301), certification name or topic. Returns the guides on sale that match, with their id, price, page and order link, and any matching guides still to come (no id: they can't be ordered yet). Without a query, lists every guide.
- **Get plans** (`search.guidesdigest_get_plans.get`): Lifetime Access: one payment for every GuidesDigest guide, now and later. Returns its price, what it covers, its order link, and the refund terms.
