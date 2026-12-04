# AirboxShip Shipping (public)

Find USPS pickup points, compare USPS and UPS rates, track USPS packages. No sign-in.

Hosted MCP server `https://airboxship.ai/mcp-public`, listed in the official MCP registry as `ai.airboxship/shipping-public`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find Pickup Locations** (`search.shipping_public_find_pickup_hubs.search`): Find nearby USPS Post Offices and Smart Lockers for package pickup/drop-off. Returns each location's id, name, type, address and distance in miles. This is a look-up only; it does not buy a label or reserve anything.
