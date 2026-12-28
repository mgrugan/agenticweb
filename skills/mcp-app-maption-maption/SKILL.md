# Maption

Travel facts, climate, events and places, plus trips you can open offline in the Maption app.

Hosted MCP server `https://maption.app/mcp`, listed in the official MCP registry as `app.maption/maption`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Local events and holidays** (`travel.maption_get_local_events.get`): Find curated recurring local festivals, parades, markets, and seasonal celebrations plus national public holidays and closure warnings by country, city, or coordinates, with optional month (1-12) or travel date window (YYYY-MM-DD) and resolved dates for the target year.
- **List starter itineraries** (`travel.maption_list_starter_itineraries.get`): List Maption's curated offline-ready starter itineraries with stop counts, attraction counts, preview pages, and direct .maption download links.
- **Trip file format** (`travel.maption_get_trip_format.get`): Get a concise guide to Maption's .maption trip JSON format (required keys, valid ID patterns, enums, reserved category IDs, privacy rules, and a minimal working example).
