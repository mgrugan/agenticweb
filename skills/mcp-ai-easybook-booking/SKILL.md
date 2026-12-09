# EasyBook

Find businesses, see free times and book, reschedule or cancel appointments on EasyBook.

Hosted MCP server `https://mcp.easybook.ai/mcp`, listed in the official MCP registry as `ai.easybook/booking`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find businesses to book** (`media.booking_find_businesses.search`): Finds businesses on EasyBook that a person can book with, by what they are looking for, industry, city or nearness to a place. Each result is one venue (a business's location) with its venueCode, organizationCode, name, industries, address, rating, whether it takes online bookings, distance in km when searching near a place, and the services that matched the search with their serviceCode and price as minorUnits with the currency's scale. Pass the venueCode to get_business for its services, staff and booking policy. Results come a page at a time; page and totalPages say whether to ask for the n
