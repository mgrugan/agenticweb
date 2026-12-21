# com.ellomind/therapy-booking

Check live availability and book therapy sessions with a Malayalam-speaking psychologist.

Hosted MCP server `https://mcp.ellomind.com/mcp`, listed in the official MCP registry as `com.ellomind/therapy-booking`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List ElloMind services** (`media.therapy_booking_list_services.get`): List session types, prices and plans for booking therapy with ElloMind. Call before creating a booking so you use a valid session_type and plan_code. Plans: 4, 8 or 12 sessions at 10, 20 or 30% off, valid 6 months, paid upfront. In-person individual sessions (Kakkanad office, one at a time) are priced separately. Couples and teen sessions are also held in person, but those are booked on ellomind.com or WhatsApp, not through this tool.
