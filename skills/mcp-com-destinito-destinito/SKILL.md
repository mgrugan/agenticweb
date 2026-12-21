# Destinito Caribbean Travel Guide

Caribbean island travel guide: restaurants, events, flights, ferries, cruise calls, live traffic.

Hosted MCP server `https://destinito.com/mcp/public`, listed in the official MCP registry as `com.destinito/destinito`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List destinations** (`travel.destinito_listdestinations.get`): Lists the Caribbean destinations Destinito covers, with each destination's slug, name and time zone, and the link to its free WhatsApp Channel for daily updates where it has one. The other tools identify a destination by these slugs. Takes no input. Covers: Anguilla; Antigua and Barbuda; Aruba; Bonaire; Curacao (Curaçao); Dominica; Guadaloupe (Guadeloupe); Martinique; Mustique; Saba; Saint Kitts and Nevis (St Kitts, Nevis); St Maarten-St Martin (St Maarten, Sint Maarten, Saint-Martin, SXM); St. Barthelémy / St. Barth's (St Barths, St Barts, Saint-Barthélemy); St. Eustatius (Statia); St. Lucia;
- **Get connectivity index figures** (`travel.destinito_getconnectivityindex.get`): Returns Destinito's own research figures: the published Caribbean air connectivity index (ranks, scores, weekly departures, direct destinations per island) and monthly cruise figures per port (calls, berths, ship days). Use for comparing islands. Destination and Month are optional. The reply includes the source Url and the licence of the figures.
