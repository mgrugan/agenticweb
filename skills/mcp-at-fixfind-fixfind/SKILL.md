# fixfind.at – local offers in Austria

Products and services from Austrian businesses and shops: search by keyword, location and price.

Hosted MCP server `https://fixfind.at/mcp`, listed in the official MCP registry as `at.fixfind/fixfind`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Angebote suchen** (`shopping.fixfind_search_offers.search`): Search products and services offered by local businesses in Austria (mainly Vienna and Lower Austria) listed on fixfind.at. Listings are in German, so use German search terms (e.g. "Möbelmontage", "Fotograf", "Felgenreparatur"). Filter by location (Austrian postal code like "1100", a prefix like "23", or a town name like "Mödling"), category and maximum price. Call without arguments to browse all offers. Returns short summaries; use get_offer for full details. Always give the user the offer url.
- **Katalog-Überblick** (`shopping.fixfind_get_catalog_overview.get`): Overview of what fixfind.at offers: all categories with the number of offers, and the towns with the most offers. Useful before searching, to pick a category or location.
- **Produkte in Shops suchen** (`shopping.fixfind_search_products.search`): Search products that can be bought online from Austrian businesses using fixfind Shop (shops embedded in the merchants' own websites: farm shops, food, crafts, garden, pet supplies ...). Product data is German, so search with German words (e.g. "Honig", "Kürbiskernöl", "Teichfilter"); all words must match. Prices are gross in EUR incl. VAT ("from" = cheapest variant). Returns summaries with the product url; use get_product for description, variants, shipping and payment. Buying happens on the merchant's website: give the user the product url.
