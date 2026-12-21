# Minicle

Free AI mini-app marketplace: 140+ utilities, 30 dashboard packs, shared rooms & live data.

Hosted MCP server `https://api.minicle.app/mcp`, listed in the official MCP registry as `app.minicle/minicle`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Minicle Mini-Apps** (`shopping.minicle_search_miniapps.search`): Search official Minicle mini-app templates (21 mascots) and approved non-commercial community AI mini-apps by keyword, everyday category (6 categories + other), free tags, or usageMode (solo, couple, family, group). Set coWorking to true for apps an AI assistant can work on together with the user (manual use always works), or false to exclude them. Returns 10 results unless limit is set (max 160); hasMore tells whether to ask for more.
- **List Dashboard Packs** (`shopping.minicle_list_dashboard_packs.get`): List or filter Minicle's official Persona Dashboard Packages (D08, D10, D13, D17, D19, D22, D25, D30) by persona, usageMode, topology, or keyword and return stateless /p/{packCode} shortlinks and 2-line install copy. Returns 10 packs unless limit is set (max 30).
- **List Official Data Connectors** (`shopping.minicle_list_data_connectors.get`): List active keyless-callable external data connectors (weather, exchange rates, public holidays, and more) with required attribution, data license, cache TTL, and parameter schema.
- **Get Minicle Design Kit** (`shopping.minicle_get_design_kit.get`): Fetch Minicle Design Kit tokens (16 WCAG-AA themes x 21 zero-CDN inline SVG mascots including official mochi-ring), compact native full-bleed CSS, Modifiable-by-Design rules for building custom user mini-apps, and iconSpec: the rules for drawing the app icon as SVG text to send with the app. Pass includeCss: false to get only the theme/mascot lists and the CSS URL.
- **Browse Public Shared Rooms** (`shopping.minicle_list_public_rooms.get`): Browse active public shared rooms (/r/{roomCode}) created from official or community mini-apps. Filter by templateSlug, hasPasscode, ballotMode, or search query q. Never leaks locked room contents.
