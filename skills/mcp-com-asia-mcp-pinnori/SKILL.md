# PinNori Korea Travel & Booking

Find Korea trips and shops, check live slots, request bookings with consent and track status.

Hosted MCP server `https://pinnori.com/api/mcp?profile=booking`, listed in the official MCP registry as `com.asia-mcp/pinnori`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find shops by destination and language** (`travel.pinnori_search_asia.search`): Find shops, restaurants or Korean car rental offices. Use destination KR and q such as "양남돈까스", "Jeju car rental", "釜山租車" or "ソウル レンタカー". Rental offices provide addresses and public phones only. Thailand and Shanghai coverage varies.
- **Search the Korean directory** (`travel.pinnori_search_stores.search`): Find Korean nail salons, beauty shops or a named restaurant by area or branch. Examples: 釜山西面美甲, 弘大美甲, Hongdae nails. Check availability only for a selected store_id. Directory entries do not guarantee availability or constitute medical advice.
- **Plan a day in Korea** (`travel.pinnori_plan_korea_day.get`): Plan a day from a hotel in Seoul, Busan or Jeju with nails, food or shopping and a return deadline. Use the public hotel name as base and return_by in local time. Check the return margin. Ambiguous starting points may yield a selection of branches.
- **Explore Shanghai** (`travel.pinnori_shanghai_guide.get`): Finds Shanghai neighborhoods, dining, attractions and routes with Chinese names and local map links.
- **Check travel context** (`travel.pinnori_travel_context.get`): Returns trip preparation or arrival information for South Korea, Japan or Shanghai based on the supplied destination and travel context.
