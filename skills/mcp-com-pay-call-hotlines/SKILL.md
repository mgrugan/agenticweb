# PayCall hotline data

Official hotline numbers and hours with sources, tested phone-menu routes to a person, hold times.

Hosted MCP server `https://pay-call.com/mcp`, listed in the official MCP registry as `com.pay-call/hotlines`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find hotlines** (`data.hotlines_search_hotlines.search`): Find official customer-service and government hotlines by organisation name ("IRS", "Chase", "HMRC", "Lufthansa") or by phone number, optionally filtered by country, kind and test status. Returns the number, hours, whether it is open now, test status and the id for the other tools.
