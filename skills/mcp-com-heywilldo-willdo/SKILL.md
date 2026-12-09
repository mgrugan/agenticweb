# WillDo

Transact with over 550 service businesses in Singapore: car battery, tyres, aircon, plumbers, etc.

Hosted MCP server `https://heywilldo.com/mcp`, listed in the official MCP registry as `com.heywilldo/willdo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List services and areas** (`tools.willdo_list_services.get`): What WillDo can arrange in Singapore (home: aircon, plumber, electrician, locksmith, digital locks, water heater, appliance repair, pest control, bulky item disposal, home cleaning, deep cleaning, movers, painting; car: battery and jump start, flat tyre and new tyres, towing, car lockout), how each is priced, and the areas covered.
- **Track record and verified reviews** (`tools.willdo_get_track_record.get`): WillDo's real track record, straight from booking records: completed jobs, verified customer reviews (rating out of 5, comment, what they paid), how often and how fast bookings find a business, and how reviews are verified. Filter by service or by a business's name (e.g. the business offered in get_booking_status). Use it when the customer asks if WillDo or a business is reliable.
