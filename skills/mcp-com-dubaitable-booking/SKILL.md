# Dubai Table

Book tables at Dubai's top restaurants, beach clubs and nights: live availability and prices.

Hosted MCP server `https://dubaitable.com/mcp`, listed in the official MCP registry as `com.dubaitable/booking`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List venues** (`media.booking_list_venues.get`): Every room Dubai Table books across Dubai: kind, area, which nights are Dubai Table nights, whether an exact table can be chosen, zones with seat and minimum-spend ranges, no booking fee, booking page and 360° tour links. Each venue also carries facts: what it suits (birthdays, corporate and private events, groups, date night, beach or pool day), minimum spend per person and per table, largest group, private rooms or cabanas, dress code and opening hours. Pass occasion to get only the venues that suit it, best matches first.
- **What's on** (`media.booking_whats_on.get`): The programme night by night — Dubai Table signature nights and venue nights — for the next N days from a date (default today in Dubai, 7 days, max 14).
- **Contact your relationship manager** (`media.booking_desk_contact.get`): How to reach a relationship manager at Dubai Table (WhatsApp or email) for anything outside these venues, large groups, or special arrangements. Dubai Table's concierge arranges tables across all of Dubai.
