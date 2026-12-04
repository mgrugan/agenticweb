# AVnester — Indian Real Estate Intelligence

Indian real estate: property search, locality insights, affordability & pan-India stamp-duty tools.

Hosted MCP server `https://mcp.avnester.com/public-mcp`, listed in the official MCP registry as `com.avnester.mcp/property-intelligence`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search India property listings** (`search.property_intelligenc_search_properties.search`): Search residential property listings anywhere in Tamil Nadu, India — any city or town. Use when the user names a place, locality, price band, BHK, or transaction type. Returns sanitized listing cards, newest first, with handoff URLs and a per-listing verification summary (verified + caveats); never returns seller contact details. `featured` marks a paid promotion; it does not change order. Places outside Tamil Nadu return supported=false with a scopeMessage.
