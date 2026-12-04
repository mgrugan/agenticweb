# OneFindMe

Search AliExpress and eBay in any language, build a budget basket, and read buying guides.

Hosted MCP server `https://onefindme.com/mcp`, listed in the official MCP registry as `com.onefindme/search`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AliExpress and eBay products** (`search.search_search_products.search`): Search AliExpress for products using the shopper's own words in any language (Hebrew, Arabic, German, Spanish, Japanese, …) — no need to know the English product name. Returns real listings with price, rating, order count, store and a link. Prices are for delivery to the given country. When eBay has matching new, fixed-price listings that ship to that country, they are returned as a separate list (ebay_results) with price, shipping cost, delivery estimate and where the item ships from, via the official eBay API. Links are affiliate links (OneFindMe may earn a commission; the price is the same 
- **Search human hair wigs** (`search.search_search_wigs.search`): Search AliExpress for human hair wigs, toppers, bundles, closures and men's hair systems (toupees) with OneFindMe's wig search: human hair listings first, synthetic left out unless the query says synthetic. Write the query the way sellers do: texture (bone straight, body wave, deep wave, water wave, kinky curly), length in inches, lace (13x4, 13x6, 5x5, 4x4, 360, glueless, headband), colour code (1B, 613, 99J, 350, P4/27) and density (150, 180, 200). English, Spanish, Portuguese and French queries are understood. Returns listings with the starting price in the delivery country's currency, orde
- **Search OneFindMe buying guides** (`search.search_search_guides.search`): Search OneFindMe's buying guides and how-to articles (about 1,200 pages in 21 languages: wigs and hair, shoe and clothing sizes, customs and import tax by country, home problems, gadgets, gifts, sales events, AliExpress shopping tips). Returns matching guides with title, URL, language, summary and section headings. Use get_guide to read one.
