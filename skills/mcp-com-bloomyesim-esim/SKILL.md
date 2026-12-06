# Bloomy eSIM

Travel data eSIMs, 200+ countries: plan picks from destination + days, live prices, checkout link.

Hosted MCP server `https://bloomyesim.com/wp-json/bloomy/v1/mcp`, listed in the official MCP registry as `com.bloomyesim/esim`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List destinations** (`travel.esim_list_destinations.get`): Use to check whether Bloomy eSIM has plans for a place, or to list all destinations. Returns countries with a dedicated plan: ISO code, localized name, number of plans and the lowest price (from_jpy, from_usd). Many more countries are covered by regional plans (200+ countries and regions in total).
- **Get setup guide** (`travel.esim_get_setup_guide.get`): Use for questions about compatibility, installing or connecting. Short setup steps for iPhone or Android (no app to download: install from the QR code or one-tap link in the phone settings), what to check before buying, and links to the full guide, the device checker and troubleshooting.
