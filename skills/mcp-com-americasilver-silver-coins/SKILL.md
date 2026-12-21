# America Silver: verified silver coin reference

Verified silver coin facts from ancient to modern: specs, silver content, comparisons, guides.

Hosted MCP server `https://americasilver.com/mcp`, listed in the official MCP registry as `com.americasilver/silver-coins`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search America Silver** (`tools.silver_coins_search.search`): Search every page of AmericaSilver.com (coins, key dates, guides, history, tools). Returns JSON {results:[{id,title,url}]}; pass an id to fetch to read the page.
- **Find coin pages** (`tools.silver_coins_search_coins.search`): List AmericaSilver.com coin pages, by words and/or filters. Leave query empty to browse a region or era.
- **Convert silver weights** (`tools.silver_coins_convert_silver_weight.get`): Convert between grams, kilograms, troy ounces, ordinary ounces, grains, pennyweights and troy pounds (NIST exact factors); optionally work out pure silver at a fineness, and an optional melt estimate (pure silver x live spot) with percentage-of-melt figures (40/60/80/90/100%), labeled as estimates, not offers or coin values.
- **Series checklist** (`tools.silver_coins_series_checklist.get`): Every date and mint of a U.S. silver coin series with business-strike and proof mintages from the verified year-by-mint tables. Leave series empty to list the series available.
