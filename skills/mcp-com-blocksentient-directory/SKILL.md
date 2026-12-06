# BlockSentient directory tools

Read BlockSentient's software listings: search, records, comparisons, methodology; send feedback.

Hosted MCP server `https://blocksentient.com/mcp`, listed in the official MCP registry as `com.blocksentient/directory`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search products** (`search.directory_search_products.search`): Finds published products in this directory by words in their name, category, tagline, use case and features. Products that match every word come first, then products that match the rarer half or more of the words, each labelled with the words it matched. Optional: a category, criteria the vendor must document (from the CTI breakdown, e.g. sso, soc2, freeTrial, publicPricing), a minimum CTI score, the order (relevance, name or cti) and an offset for the next page. Returns up to 20 results with ID, name, category, CTI score and grade, the date the facts were checked and the review address. Resul
- **Get one product** (`search.directory_get_product.get`): Returns one product's full published record: plans and prices, documented compliance and data rights, CTI score with its breakdown, features, FAQ, the date its facts were checked, the vendor pages they came from, the official site and a visit link.
- **Compare products** (`search.directory_compare_products.get`): Returns 2 to 4 products side by side with the same fields for each: plans and prices, documented compliance, transparency and data rights, CTI score with its breakdown, date checked, official site and visit link.
- **List categories** (`search.directory_list_categories.get`): Returns this directory's categories with their product counts and any CTI criteria that do not apply to a category.
- **Get methodology** (`search.directory_get_methodology.get`): Returns what the CTI score measures and what it does not, the section weights and grades, what each value such as 'Not documented' means, how prices should be read and what the visit link is.
- **Ask this directory a question** (`search.directory_ask_site.get`): Answers a plain-language question about this directory's listings, e.g. 'invoice approval tools with SSO and a free trial', with up to 10 matching products as schema.org records (review page, official site, CTI score and a visit link). It is the same answer as the site's NLWeb /ask address. No model runs: the words are matched against the listings, so short questions with the words that matter work best. Results are matches, not a ranking or a recommendation.
