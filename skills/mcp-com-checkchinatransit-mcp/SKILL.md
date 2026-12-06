# CheckChinaTransit — China 24/240-Hour Visa-Free Transit Compliance Engine

Verify China 240-hour (formerly 144h) visa-free transit eligibility, ports & third-country routes.

Hosted MCP server `https://checkchinatransit.com/api/mcp`, listed in the official MCP registry as `com.checkchinatransit/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **China Approved TWOV Entry Port & Cross-Provincial Travel Boundary Lookup** (`travel.mcp_lookup_china_transit_port_zo.search`): Look up permitted stay regions and approved entry/exit airports, seaports, and rail ports for Beijing-Tianjin-Hebei, Shanghai-Jiangsu-Zhejiang, Guangdong, Chengdu, Chongqing, Xi’an, and 24 provinces.
- **Airline Check-In Desk TIMATIC & Arrival Card Compliance Checklist** (`travel.mcp_get_airline_checkin_boarding.get`): Generate the mandatory printed document checklist required at airline check-in desks and China Immigration Temporary Entry Permit counters to prevent erroneous denied boarding.
- **Chinese COVA Visa & Passport Digital Photo Pixel/Millimeter Validator Specs** (`travel.mcp_lookup_china_visa_photo_spec.search`): Retrieve official Chinese Embassy COVA digital visa photo and physical print dimensions (33mm x 48mm, head height 28-33mm, pure white RGB 255,255,255 background).
