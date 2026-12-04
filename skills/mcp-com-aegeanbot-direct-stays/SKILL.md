# AegeanBot Direct Stays

Search verified Greek vacation rentals with live availability, prices, policies, and booking links.

Hosted MCP server `https://app.aegeanbot.com/mcp`, listed in the official MCP registry as `com.aegeanbot/direct-stays`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Listings** (`search.direct_stays_search_listings.search`): Search available vacation rentals across Greece. Pass explicit destinations, dates, guest counts and filters as structured fields; use query only for preferences not represented by another field. Do not invent locations, dates, guest counts or budgets the guest never gave. Results include stable listing ids for follow-up calls (get_listing_details, check_availability_and_price).
