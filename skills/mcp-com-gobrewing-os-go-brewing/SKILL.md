# Go Brewing

Non-alcoholic craft beer from Go Brewing: search beers, find stores near you, make a checkout link.

Hosted MCP server `https://os.gobrewing.com/api/agent/mcp`, listed in the official MCP registry as `com.gobrewing.os/go-brewing`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Go Brewing beers** (`search.go_brewing_search_beers.search`): List Go Brewing non-alcoholic beers, starter kits and hop water with price, rating and stock. Filter by words (style, flavor, name), kind, or crafted without gluten. Query "secret beer" finds Go Brewing's Secret Beer.
- **Match a taste to a beer** (`search.go_brewing_match_beers.get`): Find the Go Brewing beers closest to a person's taste, from their own words or a beer they already drink. Returns up to 5 in-stock beers, each with a reason taken from its description, plus a matching starter kit.
