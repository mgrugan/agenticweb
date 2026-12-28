# America Silver: verified silver coin reference

Verified silver coin facts from ancient to modern: specs, silver content, comparisons, guides.

Hosted MCP server `https://americasilver.com/mcp`, listed in the official MCP registry as `com.americasilver/silver-coins`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search America Silver** (`tools.silver_coins_search.search`): Full-text search across every AmericaSilver.com page: coin series, key dates, guides, history and tools. Use it to find which page covers a topic; then call fetch with a result id to read it. For one coin's specifications use get_coin; for a quoted one-sentence answer use ask_americasilver. Returns JSON {results:[{id,title,url}]}, best match first.
- **Find coin pages** (`tools.silver_coins_search_coins.search`): List AmericaSilver.com coin pages (not guides) by words and/or filters for region, era and kind. Leave query empty to browse a whole region or era. Returns titles, years and links; call get_coin for details. For guides and other pages use search.
- **Junk silver by face value** (`tools.silver_coins_junk_silver_by_face_value.get`): Pure silver in U.S. 90%, 40% and 35% silver coins counted by face value or number of coins ("$10 face of 90% dimes"), the same figures as the site's junk silver calculator. Kinds: d90 dimes, q90 quarters, h90 halves, s90 Morgan/Peace dollars, h40 1965-1970 Kennedy halves, e40 silver Eisenhower dollars, n35 wartime nickels. Optional melt estimate with 40-100% of melt figures. Call with no coins to list the kinds. For named coins of any country use silver_content.
- **Convert silver weights** (`tools.silver_coins_convert_silver_weight.get`): Convert a weight between grams, kilograms, troy ounces, ordinary ounces, grains, pennyweights and troy pounds (NIST exact factors); optionally work out the pure silver at a fineness, and an optional melt estimate with 40-100% of melt figures, labeled as estimates. Use for bars, jewelry or any weight; for coins by name use silver_content.
