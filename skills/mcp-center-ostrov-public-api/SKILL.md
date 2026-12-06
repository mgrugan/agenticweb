# Ostrov retreat center

Public retreat information, calendars and preliminary accommodation quotes for Ostrov in Karelia.

Hosted MCP server `https://ostrov.center/api/public/v1/mcp`, listed in the official MCP registry as `center.ostrov/public-api`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_center** (`tools.public_api_get_center.get`): Public location and contact information.
- **get_catalog** (`tools.public_api_get_catalog.get`): Current tariff version, resources and rules. Do not cache prices as permanent knowledge.
- **get_objects** (`tools.public_api_get_objects.get`): Current public resource descriptions and availability rules; no guarantee of open places.
- **get_events** (`tools.public_api_get_events.get`): Public programs and labeled demo data; contact the organizer to ask about joining.
