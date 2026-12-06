# PeerSpot

Published B2B software reviews, product profiles, category rankings and comparisons.

Hosted MCP server `https://www.peerspot.com/mcp`, listed in the official MCP registry as `com.peerspot/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Fetch PeerSpot product reviews** (`shopping.mcp_fetch_product_reviews.get`): Fetches published PeerSpot product reviews matching the given filters. Returns review title, body, rating, publish date, and non-identifying author info (job title, industry, company size, and company name only when the author has chosen to expose it). No personal contact information is returned. Reviews are capped at 100 per call; use reviews_limit and the date filters to page through more.
- **List PeerSpot categories** (`shopping.mcp_list_categories.get`): Lists the PeerSpot category tree one level at a time. Without parent_id returns the top-level categories; with parent_id returns that category's subcategories. Each category has its id, name, parent id and how many subcategories it has. Use show_category to see the products in a category.
- **Get PeerSpot PDF report** (`shopping.mcp_get_report.get`): Returns a download link for the latest PeerSpot PDF report: a product report (reviews, ratings, pros and cons of one product), a category report (the top products of a category compared), or a comparison report (two products head to head). The link needs no PeerSpot login and expires in 2 weeks. For type product or category pass name; for type comparison pass the two products.
