# PinNori Korea Travel & Booking

Find Korea trips and shops, check live slots, request bookings with consent and track status.

Hosted MCP server `https://pinnori.com/api/mcp?profile=booking`, listed in the official MCP registry as `com.asia-mcp/pinnori`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find shops by destination and language** (`travel.pinnori_search_asia.search`): Finds shops and public listings by destination, city and language. Coverage includes Korea, Thailand and Shanghai. Other cities may have only map links.
- **Search the Korean directory** (`travel.pinnori_search_stores.search`): Searches public Korean shop listings by city, area, category or keyword. Directory entries do not guarantee availability or constitute medical advice.
- **Explore Shanghai** (`travel.pinnori_shanghai_guide.get`): Finds Shanghai neighborhoods, dining, attractions and routes with Chinese names and local map links.
- **Check travel context** (`travel.pinnori_travel_context.get`): Returns trip preparation or arrival information for South Korea, Japan or Shanghai based on the supplied destination and travel context.
