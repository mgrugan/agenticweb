# FrontRowTickets.com MCP Server

FrontRowTickets.com inventory for AI agents: search, deals, and seat-level options.

Hosted MCP server `https://mcp.frontrowtickets.com/mcp`, listed in the official MCP registry as `com.frontrowtickets/frontrowtickets-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search events** (`search.frontrowtickets_mcp_search_events.search`): Start here for discovery: search FrontRowTickets.com ticket inventory by free text, city, date range, and category (sports, concerts, theater, comedy). All filters are optional and combine freely; returns up to 'limit' events (default 10, max 50, no further pages), soonest first, with ticket counts and starting prices. Use get_event for one event's full record, get_deals when the user has a hard budget cap.
