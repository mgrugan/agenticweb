# LXV Wine - public read-only

Read-only LXV Wine catalog, events and visit info for AI assistants. Cannot order or book.

Hosted MCP server `https://www.lxvwine.com/mcp`, listed in the official MCP registry as `com.lxvwine.www/public-read-only`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search wines** (`shopping.public_read_only_search_wines.search`): Search the wines currently for sale. Returns price, size, tasting notes, accolades and scores, spice pairings, vineyards and the product URL. Read-only; to buy, use the wine's url.
- **List events** (`shopping.public_read_only_list_events.get`): List upcoming public events and tastings with dates, venue, cost and a booking link. Read-only; it cannot reserve anything: book at the booking_url (Tock).
- **Visit information** (`shopping.public_read_only_get_visit_info.get`): Address, hours, phone, how reservations work, and the wine club link. Read-only.
