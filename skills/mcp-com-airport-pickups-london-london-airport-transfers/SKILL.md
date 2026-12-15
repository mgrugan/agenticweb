# Airport Pickups London

Quote, book, track and see live cars near UK airports. Fixed prices; no signup to start.

Hosted MCP server `https://mcp.airport-pickups-london.com/mcp`, listed in the official MCP registry as `com.airport-pickups-london/london-airport-transfers`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look Up Booking** (`travel.london_airport_trans_lookup_booking.search`): Details of a booking made through this connection: status, route, pickup time, price, payment, driver information once assigned, and the manage-booking URL. Takes the booking reference alone (the numeric reservation ID from the confirmation email); without a reference it lists the bookings made through this connection. A booking that was made elsewhere (website, phone, another app) is not opened here: the result is the Manage Booking page link, where the customer signs in on the website.
