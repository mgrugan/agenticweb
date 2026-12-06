# NakamotoNotes Bitcoin Barometer

Bitcoin Barometer: Heat Score, BTC price, ten indicators and daily history. Read-only.

Hosted MCP server `https://nakamotonotes.com/mcp`, listed in the official MCP registry as `com.nakamotonotes/barometer`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Bitcoin Barometer snapshot** (`shopping.barometer_get_market_snapshot.get`): Current Bitcoin Barometer reading: Heat Score 0-100, zone and zone bands, yesterday and last week, BTC price with 24h and 7d change, and the ten indicators with value, heat and a one-line meaning. Descriptive only.
- **Explain one Barometer indicator** (`shopping.barometer_explain_indicator.get`): What one Barometer indicator measures, its current value and heat, and how it feeds the score.
