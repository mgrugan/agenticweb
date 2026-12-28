# FindMyProduct

Compare stores, deals and buying guides. Read-only. Partner links may earn commission.

Hosted MCP server `https://findmyproduct.app/mcp`, listed in the official MCP registry as `app.findmyproduct/search`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare product stores** (`tools.search_compare_product_stores.get`): Compare official country-matched retail partner stores (AliExpress, AliExpress SuperDeals, plus category-matched Awin/CJ partners; eBay only while its partner programme is on) for any product query. Returns https://findmyproduct.app/api/go store links (they may earn an affiliate commission) and never invents prices. Read-only.
- **Today's and festive deals** (`tools.search_get_todays_and_festive_deals.get`): Retrieve festive shopping events that are on today (real calendar dates: Black Friday to Cyber Monday, Christmas gift ideas, Boxing Day, Diwali, Lunar New Year, EOFY, 11.11), today's picks, and curated spotlights with https://findmyproduct.app/api/go store comparison links (they may earn an affiliate commission). Read-only.
- **Search buying guides** (`tools.search_search_buying_guides.search`): Search FindMyProduct's independent specification checklists and buying guides in D1, returning practical buying summaries, canonical /blogs/<slug> URLs, and https://findmyproduct.app/api/go store comparison links (they may earn an affiliate commission). Read-only.
