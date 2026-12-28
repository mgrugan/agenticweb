# Inescapable Detail

Mobile car detailing in Jacksonville, FL: prices, open times and booking.

Hosted MCP server `https://inescapable.app/mcp`, listed in the official MCP registry as `app.inescapable/booking`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Services and prices** (`tools.booking_get_services.get`): The menu with today's prices in US dollars. The price shown is the total: stains, sand, pet hair and smells are included.
- **Open days and times** (`tools.booking_find_open_times.search`): Open visit times in the next days (Jacksonville time). Mornings are 7 to 11 AM, afternoons 12:30 to 5 PM; Monday, Wednesday and Friday are mornings only; Saturday is closed. Set whole_day true for more than one car: only days with the whole day open are listed. More than one car at one address: text David.
