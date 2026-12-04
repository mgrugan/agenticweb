# Dolphin Industrial Parts

Supported OEM brands, models and part numbers for compatible marine spare parts. No prices.

Hosted MCP server `https://dolphinindustrialparts.com/agent/mcp`, listed in the official MCP registry as `com.dolphinindustrialparts/parts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List OEM brands** (`tools.parts_list_brands.get`): List the OEM brands and equipment families for which Dolphin Industrial Parts quotes compatible parts, with model counts. Availability and price are quoted per application.
- **Page through catalog parts** (`tools.parts_list_catalog.get`): Page through catalog parts for one equipment family, 100 per page. Returns part numbers and descriptions with paging info. Availability and price are quoted per application.
- **Prepare a quote request** (`tools.parts_request_quote.get`): Prepare a parts quote request (part numbers, quantities, equipment type, make, model, serial, country, notes). It never submits anything: it returns the cleaned request, the quote form URL and contact details so the customer can send it. Quotes are in USD within 1 business day. Availability and price are quoted per application.
- **Get the site manifest** (`tools.parts_get_manifest.get`): Site, contact details, endpoints, tools, limits and disclaimer for Dolphin Industrial Parts. Availability and price are quoted per application.
