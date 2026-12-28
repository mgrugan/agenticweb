# Arelia Jewelers shopping

Search Arelia's lab-grown diamonds and jewelry, check grading reports and prepare shopper carts.

Hosted MCP server `https://mcp.areliajewelers.com/mcp`, listed in the official MCP registry as `com.areliajewelers/shopping`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **search_diamonds** (`search.shopping_search_diamonds.search`): Search available loose diamonds by specification, sorted and paginated. Colorless D-F by default; set color to pink, yellow, blue, green, orange or colored for fancy colored diamonds. Use direct=true for final-sale offers. Show both prices and their terms when present. Direct Exclusive has no standard option.
- **lookup_certificate** (`search.shopping_lookup_certificate.search`): Check an exact diamond by grading report number. Returns availability, verified specifications and separately labeled alternatives with links and prices.
- **get_diamond** (`search.shopping_get_diamond.get`): Read current availability, price and links by public ID, Arelia diamond URL or grading report. Include the lab when known. Only exact matches are returned.
- **search_catalog** (`search.shopping_search_catalog.search`): Find available earrings, necklaces, bracelets, rings, wedding bands, custom ring settings, or loose diamonds. Try query 'earrings' without a category. Jewelry results group selectable variants by design. Use search_diamonds for advanced diamond specifications.
- **get_item** (`search.shopping_get_item.get`): Read a diamond, jewelry item, wedding band, or ring setting (ARS-xxxxx) by public ID. A design returns a page of selectable variants. Use the selected variant ID and any required finger size to get its price and cart link.
- **assess_diamond_value** (`search.shopping_assess_diamond_value.get`): Compare a diamond's price with similar available Arelia listings. Returns median and price percentile only for a complete set of at least 10 peers. This is not an appraisal.
