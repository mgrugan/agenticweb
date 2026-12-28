# BookTheTee Golf Tee Times

160 public golf courses, 8 US metros; date-aware windows, seasonal closures, official booking links.

Hosted MCP server `https://bookthetee.com/mcp`, listed in the official MCP registry as `com.bookthetee/golf`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search golf courses** (`tools.golf_search_courses.search`): Search public golf courses with official tee-time booking links. Filters are optional and combine with AND. query = free text (name, town/state, region, description, booking engine, caveats). booking_method = "online_direct", "phone_only", "hotel_guest_only", "online", "phone" or "walk_on" (other values return an error). region accepts slugs, display names ("Phoenix / Scottsdale") and aliases ("Phoenix", "Vegas", "New York"). Pagination: limit (1-100, default 20) + offset; the response includes total, count, offset, limit, has_more, next_offset. Unknown parameters are reported in warnings. max
- **List regions** (`tools.golf_list_regions.get`): All available regions (metro areas): slug, name, course_count, api_url, last_updated.
