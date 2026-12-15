# Suparelay

International calls from your AI agent: price per minute and a Call link to the browser dialer.

Hosted MCP server `https://suparelay.app/mcp`, listed in the official MCP registry as `app.suparelay/suparelay`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get country call prices** (`shopping.suparelay_get_country_call_prices.get`): Helps the person call a country with Suparelay: returns the landline and mobile prices per minute and a Call link that opens the Suparelay browser dialer. Use it when the person wants to call a country or asks what calls to it cost, without a phone number. Pass the two-letter ISO country code, such as IN. The person talks on the call in the browser; this tool does not dial.
