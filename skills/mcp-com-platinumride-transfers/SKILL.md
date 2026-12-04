# Platinumride

Gulf cross-border private transfers: routes, per-vehicle prices, border steps, booking inquiries

Hosted MCP server `https://platinumride.com/mcp`, listed in the official MCP registry as `com.platinumride/transfers`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search transfer routes** (`tools.transfers_search_routes.search`): First step for any trip question. Finds Platinumride private transfer routes when the user names cities, countries, airports (e.g. DXB, RUH) or Arabic city names. Full sentences and common typos are fine. Returns matching routes with summary info: slug, travel time, distance, border crossings, indicative per-vehicle 'from' prices and booking links. For full price tiers, border steps and timing of one route, call get_route_details with a returned slug. Call create_inquiry once the customer wants to book. If nothing matches, the route list is empty and suggestions are returned. Then try another 
- **List travel guides** (`tools.transfers_list_travel_guides.get`): Lists all of Platinumride's published travel guides (currently 13) in one response, with no pagination or filtering. Each entry has a title, cities, route slug and page URL. Pass a guide slug to get that guide's full text, sections and FAQs. Use it for questions about driving time, border documents and what to expect on the road. For prices and booking, use search_routes and get_route_details instead.
