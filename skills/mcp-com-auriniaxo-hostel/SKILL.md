# Aurinia XO MCP

Aurinia XO MCP — booking for a hostel in Kamianets-Podilskyi: check bed availability and reserve.

Hosted MCP server `https://auriniaxo.com/mcp`, listed in the official MCP registry as `com.auriniaxo/hostel`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_offers** (`tools.hostel_get_offers.get`): Reports the promotion Aurinia XO (Kamianets-Podilskyi) is advertising publicly at this moment: the text of the active site banner, its promo code, the discount percent, and any condition attached to that code — notably requires_full_buyout, a code that applies only when the stay takes every bed in the hostel, with beds_required giving that bed count. The promo_code returned is the one to pass to get_availability or book. Read-only, no authorization. offers is an empty array when nothing is being advertised, which is the normal state between campaigns. Optional locale (ua, en, de, it, fr, pl, b
