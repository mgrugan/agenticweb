# Banner & Booth

Plan, order and proof U.S.-printed trade show displays: quotes, artwork uploads, proofs, pay links.

Hosted MCP server `https://mcp.bannerandbooth.com/mcp`, listed in the official MCP registry as `com.bannerandbooth/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search trade show displays** (`tools.mcp_search_displays.search`): Search Banner & Booth's 890-product / 7809-option catalog of U.S.-printed trade show displays, backdrops, booth kits, table throws, retractable banners, canopies, flags, banners and signs. Returns compact results (sku, price, size, fire rating, lead time). Use this first, then get_display or create_cart_url.
- **Plan a complete booth for a budget** (`tools.mcp_plan_booth_kit.get`): Build priced booth plans (value / starter / standard / premium) for a 10x10, 10x20, tabletop or outdoor canopy space, use current catalog prices, check venue height and fire rules, and return one checkout link per plan. Pass show (e.g. 'CES', 'NRF') or show_date for the exact order cutoff.
- **Venue fire code + artwork/order cutoff** (`tools.mcp_check_venue_and_cutoff.get`): For a venue and show date: the hall's fire code (NFPA 701 / CPAI-84 / FDNY / CA Title 19), inline height cap, nearest print hub, and the last day to order and approve the proof for ground or UPS 2nd Day Air (weekends and UPS holidays skipped). Pass a sku for its exact production time.
- **Rent vs. buy booth cost** (`tools.mcp_calculate_booth_tco.get`): Compare multi-show decorator rental + drayage against owning a parcel-shipped Banner & Booth kit (defaults to the BB-KIT-1010A price).
- **Size charts** (`tools.mcp_get_size_chart_specs.get`): Reference sizes: 10x10 inline booth height rules, 6 ft / 8 ft tablecloth sizes, retractable banner visible area, step-and-repeat and canopy sizes.
