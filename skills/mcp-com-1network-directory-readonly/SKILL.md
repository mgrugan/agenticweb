# 1Network local business directory (read-only)

Read-only: search US local businesses, read a page, counts and prices. Free, no key.

Hosted MCP server `https://1network.com/mcp/readonly`, listed in the official MCP registry as `com.1network/directory-readonly`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List categories** (`places.directory_readonly_list_categories.get`): List business categories with their slugs, optionally only those matching `search` (for example "plumb") or under one `parent`. Use the slug in search_businesses, count_businesses and request_quotes. Free.
- **List states and cities** (`places.directory_readonly_list_locations.get`): List US states with business counts, or the cities of one state (pass `state`, optionally `search` to narrow by name). Free.
- **Count businesses** (`places.directory_readonly_count_businesses.get`): Count the businesses 1network lists for a category, state and city (or one industry directory). Free and fast. Also tells you where to buy a list of them: lists are sold by Data Candy, never on 1network.
- **Prices** (`places.directory_readonly_get_prices.get`): What is free on 1network (searching, reading pages, quote requests and messages to opted-in businesses) and what business owners pay for: Featured, Verified badge, Category sponsor and prepaid credits. Free.
