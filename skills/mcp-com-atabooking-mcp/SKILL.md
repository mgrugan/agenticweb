# ATAbooking

Book hotels direct through your AI, for a 5% fee. Demo: sample hotels, no real bookings yet.

Hosted MCP server `https://atabooking.com/mcp`, listed in the official MCP registry as `com.atabooking/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search venues** (`media.mcp_search_venues.search`): Covers Koh Samui, Thailand. Use this when the guest wants a hotel, restaurant or attraction in a place, e.g. 'a quiet hotel near Bophut' or 'seafood in Chaweng'. Results are sorted by distance when you give `near`. Don't use this when you already have a venue_id: call get_venue. Results come in pages of 10: when more_results is true, call again with the same arguments and cursor: next_cursor. sponsored: true marks a paid placement (the venue pays for Premium); ATAbooking labels these 'Sponsored'.
