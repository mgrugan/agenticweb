# Neptune Cigars

Premium cigar search, community ratings, live availability and US state shipping rules.

Hosted MCP server `https://mcp.neptunecigar.com/mcp`, listed in the official MCP registry as `com.neptunecigar/catalog`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Cigars** (`search.catalog_search_cigars.search`): Search premium cigar lines in the Neptune Cigars / Cigar Scanner catalog. All filters optional. strength: Mild | Mild-Medium | Medium | Medium-Full | Full. origin examples: Nicaragua, Dominican Republic, Honduras, USA. wrapper examples: Connecticut, Maduro, Habano, Corojo, Nicaraguan. max_box_price filters on the line's cheapest box. min_rating is 1-5 stars (community ratings from Cigar Scanner). Returns up to `limit` (max 25) lines sorted by rating quality.
- **Get Cigar Line Details** (`search.catalog_get_cigar_line.get`): Full details for one cigar line, by line_id (from search_cigars) or name. Returns taste profile (strength/wrapper/binder/filler/origin), community rating breakdown incl. draw/burn/aroma/taste sub-ratings, price range, and description from the Cigar Scanner knowledge base.
- **Search Products In Stock** (`search.catalog_search_products.search`): Search buyable products (SKUs) on neptunecigar.com by name. Returns live sellable items — exact vitola/packaging (single, 5-pack, box) — with current price, stock availability, and a direct product URL. Use search_cigars first to pick a line, then this to find what's in stock.
