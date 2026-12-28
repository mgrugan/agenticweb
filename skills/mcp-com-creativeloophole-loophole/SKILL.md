# Loophole

Loophole: read-only creative-finance listings, categories, deal math, and guides.

Hosted MCP server `https://creativeloophole.com/api/mcp`, listed in the official MCP registry as `com.creativeloophole/loophole`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Loophole listings** (`shopping.loophole_search_listings.search`): Search public Loophole creative-finance listings (approved, published, unsold, owner not banned) with investor buy-box filters: free-text query, deal category, asset class, deal structure or deal_type (sub-to, seller finance, wrap, lease option), city, state, location text, price range, max down payment, max payment, max interest rate, and min estimated monthly cash flow. Returns a summary per listing (price, down payment, payment, rate, estimated cash flow) with its creativeloophole.com URL. Read-only; never returns seller contact details.
- **List Loophole categories** (`shopping.loophole_list_categories.get`): Loophole's asset classes and the deal structures each one supports, plus live counts of public listings per asset class, deal structure, and listing category. Use it to pick valid filter values for search_listings. Read-only.
- **List Loophole creative-finance guides** (`shopping.loophole_list_guides.get`): Loophole's plain-English guides to creative finance (seller financing, subject-to, lease options, wraps, vehicles/boats/businesses). Without a slug, lists titles, summaries, and URLs; with a slug, returns that guide's full text and FAQs. General information, not advice. Read-only.
