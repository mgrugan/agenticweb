# Comidoc

Verified Udemy coupons, courses, topics and trends. Premium opens coupons in your browser (OAuth).

Hosted MCP server `https://mcp.comidoc.com`, listed in the official MCP registry as `com.comidoc/comidoc`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search courses** (`tools.comidoc_search_courses.search`): Search the Comidoc historical course catalog with topic, quality, freshness, coupon availability, repeat-course, and regular-issuer filters. Coupon capacity and remaining redemptions are always returned when known. Courses with an active coupon carry an access block: what opening the coupon requires, the price with and without it, and the savings. Each course has course_url, its Comidoc course page; coupon codes are not included.
- **Find coupon offers** (`tools.comidoc_find_offers.search`): Find current or historical coupon offers. Returns total, remaining, redeemed, expiry, and observation freshness. Active offers carry an access block: what opening the coupon requires, the price with and without it, and the savings. Each course has course_url, its Comidoc course page; coupon codes are not included.
- **Get filter options** (`tools.comidoc_get_filter_options.get`): Return the current categories, languages, levels, and canonical filter values accepted by the course and offer search filters.
- **List topics** (`tools.comidoc_list_topics.get`): Discover Comidoc topic slugs by catalog size, name, or temporal trend.
- **Get trending courses** (`tools.comidoc_get_trending_courses.get`): Return temporal course trends for 24 hours, 7 days, or 30 days with score version, rank movement, signals, and coupon availability.
