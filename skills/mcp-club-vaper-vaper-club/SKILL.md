# Vaper.club

Read-only vape industry data: posts, brands, shops, product search, comparison and reviews.

Hosted MCP server `https://api.vaper.club/mcp`, listed in the official MCP registry as `club.vaper/vaper-club`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_latest_posts** (`shopping.vaper_club_get_latest_posts.get`): Get the latest published Vaper.club posts (news, reviews, guides). Returns title, slug, short summary, category, publish/update time and source URL; not the full article text. Use when users ask for recent vape industry news or articles.
- **search_posts** (`shopping.vaper_club_search_posts.search`): Search published Vaper.club posts by keyword (brand, model, topic). Returns paged post summaries with source URLs. Date filters apply to the returned page only.
- **search_brands** (`shopping.vaper_club_search_brands.search`): Search vape brands on Vaper.club by name, alias or company name. Returns brand id, name, aliases, logo, official website and product count. At least one of query or category_name is required.
- **get_brand_details** (`shopping.vaper_club_get_brand_details.get`): Get a brand profile: description, official website, company, aliases, rating, categories and the product models listed under the brand. Identify the brand with brand_id (from search_brands), slug, or brand_name.
- **search_shops** (`shopping.vaper_club_search_shops.search`): Search retail shops listed on Vaper.club by name/website and/or country. Returns public shop profile data: website, locations, product count and user rating. At least one of query or country is required.
- **get_shop_details** (`shopping.vaper_club_get_shop_details.get`): Get a shop profile: description, locations, rating, main brands and categories. Identify the shop with shop_id (from search_shops), slug, or shop_name.
