# My San Felipe Vacation

Live availability, prices and direct booking for vacation rentals in San Felipe, Baja California

Hosted MCP server `https://mcp.mysanfelipevacation.com/mcp`, listed in the official MCP registry as `com.mysanfelipevacation/rentals`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search available vacation rentals** (`tools.rentals_search_properties.search`): Search My San Felipe Vacation rentals in San Felipe, Baja California, Mexico that are available for the given dates and party size. Returns live total prices in USD for the whole stay (rent plus required fees, excluding the refundable security deposit). Default sort is best fit for the party size (homes that sleep closest to the number of guests first, then cheapest); use sort=price_low for cheapest first. Page through all matches with offset. Unsupported parameters are rejected. Use get_quote with a property_id for the itemized price, and get_property_details for beds, amenities and house rul
