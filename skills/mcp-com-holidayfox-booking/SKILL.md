# HolidayFox

Search independent UK holiday stays, check live availability and exact prices, then open checkout.

Hosted MCP server `https://mcp.holidayfox.com/mcp`, listed in the official MCP registry as `com.holidayfox/booking`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search HolidayFox stays** (`search.booking_search_stays.search`): Search HolidayFox for UK holiday accommodation — farm stays, glamping, shepherd huts, caravan and camping pitches, and self-catering cottages. Filter by area and by amenity/audience tags. When checkinDate and checkoutDate are supplied, each result carries the live total price for that exact stay and only genuinely bookable options are counted. Returns destination ids used by the other tools.
- **HolidayFox features for accommodation owners** (`search.booking_get_host_features.get`): What HolidayFox offers accommodation owners and hosts (not guests): the booking widget, live chat, websites, listings and calendar sync with Airbnb, Booking.com, Pitchup and other booking sites, including one export link per site, linked whole-site and exclusive-use bookings, 15-minute imports and nightly link tests. Returns features, setup steps, FAQs and contact details.
