# CourierPR

Search and read published company press releases across six newsroom desks and twenty categories.

Hosted MCP server `https://courierpr.com/api/mcp`, listed in the official MCP registry as `com.courierpr/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Newsroom desks and categories** (`search.mcp_list_desks.get`): The six newsroom desks and the twenty categories under them, with slugs and links. Use it to resolve a topic the user named ('tech', 'health') into a desk or category before calling latest_releases. Returns no releases.
- **Newest press releases** (`search.mcp_latest_releases.get`): The newest published press releases, optionally within one desk or one category. Use it for 'what is new in tech', 'latest funding announcements', 'recent releases on CourierPR'. Each result is a title, company, date, short summary and a link; the full text is on the linked page. Limitation: at most 10 per call, newest first, no date filter.
- **Search press releases** (`search.mcp_search_releases.search`): Full-text search over every published press release (title and body), optionally within one category. Use it when the user names a company, product, person or topic. Returns short summaries with links; the full text is on the linked page. Limitation: English full-text matching, at most 10 results, no date filter.
- **How to publish a press release on CourierPR** (`search.mcp_how_to_file.get`): What filing a release on CourierPR involves: what is accepted (the press code) and the links to file, for agencies and for journalists. Use it when the user asks how to publish or distribute a press release. Returns links only; it does not file anything.
- **Search (connector)** (`search.mcp_search.search`): Connector-style search over published press releases. Returns ids for fetch. Prefer search_releases when you can filter by category.
