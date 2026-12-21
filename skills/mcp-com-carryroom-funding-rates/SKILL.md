# carryroom

Crypto perp funding rates across exchanges and carry pairs. Read-only, free, no key.

Hosted MCP server `https://www.carryroom.com/mcp`, listed in the official MCP registry as `com.carryroom/funding-rates`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List exchanges** (`finance.funding_rates_list_venues.get`): Exchanges carryroom collects perpetual-futures funding rates from, with how many contracts each has in the latest snapshot. Use the slugs in the other tools.
