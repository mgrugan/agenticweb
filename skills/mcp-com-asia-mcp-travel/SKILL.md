# PinNori · Asia MCP Travel

PinNori Korea trips: hotels, dining, beauty, shopping, routes, QR translation and booking requests.

Hosted MCP server `https://asia-mcp.com/api/mcp`, listed in the official MCP registry as `com.asia-mcp/travel`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **PinNori · 한국어로 보여주는 도움 카드** (`travel.travel_pinnori_help.get`): Traveller is stuck in person anywhere in Korea: waitlist needs a Korean phone number (wait), ordering kiosk rejects the card (kiosk), card declined (pay), allergy or food restriction (food), ask if a restaurant can seat them now (eat), ask someone to phone a shop (call), show a taxi driver an address (taxi), top up a transit card (topup). Returns the Korean sentence to show, the replies staff may give, and a card URL to open on the phone. Works at any shop, no login. Does not contact the shop, make a booking or confirm food safety. For an emergency tell the user to call 119 (ambulance, fire) o
- **Korea car rental offices** (`travel.travel_search_car_rentals.search`): Search Korean car rental offices. Use Jeju for all CJU-area registrations or CJU shuttle for airport stops. Pickup and dropoff are standard KST windows. Respect conditions and verify missing times with the provider. Verify pickup, operation and rates directly. No live booking.
- **Find shops by destination and language** (`travel.travel_search_asia.search`): Find shops, restaurants or Korean car rental offices. Use destination KR and q such as "양남돈까스", "Jeju car rental", "釜山租車" or "ソウル レンタカー". Rental offices provide addresses and public phones only. Thailand and Shanghai coverage varies.
- **Search the Korean directory** (`travel.travel_search_stores.search`): Find Korean nail salons, beauty shops or a named restaurant by area or branch. Examples: 釜山西面美甲, 弘大美甲, Hongdae nails. Check availability only for a selected store_id. Directory entries do not guarantee availability or constitute medical advice.
- **Search Ulsan manufacturers** (`travel.travel_search_companies.search`): Search public manufacturing capabilities in Ulsan, South Korea. Korean, English and Chinese product names. Not an endorsement or verified export offer.
