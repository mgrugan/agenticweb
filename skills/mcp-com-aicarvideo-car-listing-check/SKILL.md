# Car Listing Check

Check supplied vehicle listings for completeness and presentation, with a score and concrete fixes.

Hosted MCP server `https://mcp.aicarvideo.com/mcp`, listed in the official MCP registry as `com.aicarvideo/car-listing-check`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Car Listing Checklist** (`tools.car_listing_check_get_car_listing_checklist.get`): Use this when the user wants a static dealer vehicle-listing checklist for Germany, the US, the UK or a generic market, optionally for a new or used vehicle. Returns recommended fields, photo order, title pattern and description structure in English. It does not fetch or scrape any website or verify vehicle facts, and is not legal advice. No images or videos are generated. No listing is stored or changed; operational call metrics are logged. Do not use for checking live portal rules, retrieving ads, vehicle inspections or generating images or videos.
